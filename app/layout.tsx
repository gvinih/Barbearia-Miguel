import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Yosh Studio | Barber Studio', description: 'Agende seu horário na Yosh Studio em Boituva. Corte, barba e cuidado com identidade.', openGraph: { title: 'Yosh Studio | Barber Studio', description: 'Seu estilo. Sua identidade. Agende na Yosh Studio.', locale: 'pt_BR', type: 'website' } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang='pt-BR'><body>{children}</body></html>; }
