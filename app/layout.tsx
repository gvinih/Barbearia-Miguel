import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = { title: 'Barbearia Miguel', description: 'Agende seu próximo corte.' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang='pt-BR'><body>{children}</body></html>;
}
