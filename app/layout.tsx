import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Fátima Paúl Ayala | Portafolio',
  description: 'Portafolio académico y personal de Fátima Paúl Ayala: medicina, proyectos, liderazgo y voluntariado.',
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
