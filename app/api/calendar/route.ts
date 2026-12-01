function escapeICS(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
}
function localStamp(date: string, time: string) {
  return date.replace(/-/g, "") + "T" + time.replace(/:/g, "") + "00";
}
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date") || "";
  const time = searchParams.get("time") || "";
  const duration = Number(searchParams.get("duration") || 60);
  const service = searchParams.get("service") || "Serviço";
  const name = searchParams.get("name") || "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time) || !Number.isFinite(duration) || duration < 1 || duration > 240) return new Response("Dados de evento inválidos.", { status: 400 });
  const start = new Date(date + "T" + time + ":00-03:00");
  if (Number.isNaN(start.getTime())) return new Response("Data inválida.", { status: 400 });
  const end = new Date(start.getTime() + duration * 60000);
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(end);
  const endDate = parts.find(p=>p.type==="year")!.value + "-" + parts.find(p=>p.type==="month")!.value + "-" + parts.find(p=>p.type==="day")!.value;
  const endTime = new Intl.DateTimeFormat("en-GB", { timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(end);
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Studio Yosh//Booking//PT-BR", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "BEGIN:VEVENT",
    "UID:" + crypto.randomUUID() + "@studioyosh", "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""),
    "DTSTART;TZID=America/Sao_Paulo:" + localStamp(date, time), "DTEND;TZID=America/Sao_Paulo:" + localStamp(endDate, endTime),
    "SUMMARY:" + escapeICS("Agendamento - Studio Yosh"), "DESCRIPTION:" + escapeICS(service + (name ? " | Cliente: " + name : "")),
    "LOCATION:" + escapeICS("Rua Ângelo Ribeiro, 765, Sala 02, Centro, Boituva, SP"), "END:VEVENT", "END:VCALENDAR"
  ].join(String.fromCharCode(13, 10));
  return new Response(ics, { headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": 'inline; filename="studio-yosh-agendamento.ics"', "Cache-Control": "no-store" } });
}
