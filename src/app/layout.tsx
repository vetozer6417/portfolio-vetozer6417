import { Analytics } from "@vercel/analytics/react"
import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import local from 'next/font/local';

const lato = local({
  src: [
    {
      path: '../../public/fonts/Lato-Light.ttf',
      weight: '300',
      style: 'normal'
    },
    {
      path: '../../public/fonts/Lato-LightItalic.ttf',
      weight: '300',
      style: 'italic'
    },
    {
      path: '../../public/fonts/Lato-Regular.ttf',
      weight: '400',
      style: 'normal'
    },
    {
      path: '../../public/fonts/Lato-Italic.ttf',
      weight: '400',
      style: 'italic'
    },
    {
      path: '../../public/fonts/Lato-Bold.ttf',
      weight: '700',
      style: 'normal'
    },
    {
      path: '../../public/fonts/Lato-BoldItalic.ttf',
      weight: '700',
      style: 'italic'
    },
  ],
  variable: '--font-lato'
})

const firaCode = local({
  src: [
    {
      path: '../../public/fonts/FiraCode-VariableFont_wght.ttf',
    }
  ],
  variable: '--font-firacode'
});

export const metadata: Metadata = {
  title: 'Theerat (Que) Punyasit | Business Analyst, Product Owner, Product Development',
  description:
    'Portfolio of Theerat (Que) Punyasit: business analysis, product ownership and product development experience at Betagro Ventures, Stream I.T. Consulting and Clubism.',
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${firaCode.variable} ${lato.variable} bg-face`}>
      <body className="flex min-h-screen flex-col font-sans">
        <Header/>
        {children}
        <Analytics/>
        <Footer/>
      </body>
    </html>
  );
}
