import { Playfair_Display, Great_Vibes, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' });
const script = Great_Vibes({ weight: '400', subsets: ['latin'], variable: '--font-script' });
const sans = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-sans' });
export const metadata = { title: 'Mis XV - Camila | Invitación Digital a Medida', description: 'Te espero para compartir una noche inolvidable.' };
export default function RootLayout({ children }) {
  return (
    <html lang='es' suppressHydrationWarning className={playfair.variable + ' ' + script.variable + ' ' + sans.variable}>
      <body className='bg-[#FAF7F2] text-slate-800 font-sans antialiased'>{children}</body>
    </html>
  );
}
