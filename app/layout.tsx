import type { Metadata } from 'next';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/space-grotesk/latin-500.css';
import '@fontsource/space-grotesk/latin-700.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/latin-600.css';
import './globals.css';

const canonical=process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
export const metadata: Metadata = {
  metadataBase: new URL(canonical),
  title: 'Ryan Kibariki | IT, Networking & Cybersecurity',
  description: 'Ryan Kibariki — Nairobi-based ICT professional. Building systems, securing connections, and solving problems.',
  openGraph: {title:'Ryan Kibariki | Digital Command Center',description:'IT support, network engineering, cybersecurity fundamentals and practical technology projects.',type:'website',images:['/og.svg']},
  robots: {index:!!process.env.NEXT_PUBLIC_SITE_URL,follow:!!process.env.NEXT_PUBLIC_SITE_URL},
  icons: {icon:'/favicon.svg'},
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
