import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "Studio Legale Giuliano - Siracusa",
  description: "Lo Studio Legale Giuliano assiste i clienti in ogni grado del giudizio civile, dal Tribunale alla Corte di Cassazione",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className={`${inter.variable} ${playfair.variable}`}>
        <header style={{ padding: '2rem 0', borderBottom: '1px solid #eaeaea' }}>
          <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-playfair)' }}>Studio Legale Giuliano</h2>
            <nav style={{ display: 'flex', gap: '2rem' }}>
              <a href="/">Home</a>
              <a href="/lo-studio">Lo Studio</a>
              <a href="/aree-di-attivita">Attività</a>
              <a href="/team">Il Team</a>
              <a href="/contatti">Contatti</a>
              <a href="/consulenza-ai" style={{ color: 'var(--accent-color)', fontWeight: 'bold' }}>Assistente AI</a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer style={{ backgroundColor: 'var(--primary-color)', color: 'var(--white)', padding: '3rem 0', marginTop: '4rem' }}>
          <div className="container">
            <p>&copy; {new Date().getFullYear()} Studio Legale Giuliano. Tutti i diritti riservati.</p>
            <p>Via Nizza n. 16, 96100 Siracusa | T. 0931 22244 | avvcvgiuliano@studiolegalegiuliano.it</p>
          </div>
        </footer>
        
        {/* Floating WhatsApp Button */}
        <a href="https://wa.me/393388610486" className="whatsapp-float" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 32 32" width="32" height="32" fill="currentColor">
            <path d="M16 2a13.9 13.9 0 0 0-11.8 21.2L2 30l6.9-2.2A13.9 13.9 0 1 0 16 2zm0 25.4c-2.3 0-4.5-.6-6.4-1.7l-.5-.3-4.8 1.5 1.5-4.6-.3-.5A11.5 11.5 0 1 1 16 27.4zm6.3-8.6c-.3-.2-2-.1-2.3-.9-.1-.2-.2-.4-.4-.5-.2-.2-.5-.1-.7.1s-.8 1-1 1.2c-.2.2-.4.2-.7.1-.9-.4-2-1.1-2.8-2-.6-.7-1.1-1.5-1.4-2.4-.1-.3.1-.4.2-.6l.4-.5c.1-.2.2-.3.1-.5s-.8-2-1.1-2.4c-.3-.4-.5-.3-.7-.3h-.6c-.2 0-.6.1-.9.4-.3.4-1.2 1.2-1.2 2.8 0 1.7 1.3 3.3 1.5 3.5.2.2 2.4 3.7 5.8 5.1 2.3.9 3.3 1 4.5.8 1.3-.2 2.7-1.1 3.1-2.2.4-1 .4-1.9.3-2.1-.2-.1-.5-.2-.9-.4z"/>
          </svg>
        </a>
      </body>
    </html>
  );
}
