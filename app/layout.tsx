import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Remit Transfer | Send money worldwide', description: 'A simpler way to send money from the UAE.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
