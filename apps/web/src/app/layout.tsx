import type { Metadata } from 'next';
import { Fredoka, Nunito } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';

const fredoka = Fredoka({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap'
});

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-body',
  display: 'swap'
});

export const metadata: Metadata = {
  title:
    'Espaço Corpo Ativo | Natação Infantil e Hidroginástica em Paulista - PE',
  description:
    'Espaço Corpo Ativo - Natação Infantil e Hidroginástica em Paulista - PE. Saúde, confiança e diversão em cada braçada!'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body
        className={`${fredoka.variable} ${nunito.variable} antialiased selection:bg-brand-orange selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
