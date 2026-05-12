import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", weight: ['300', '400', '500', '600'] });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", weight: ['400', '600', '700'] });

export const metadata: Metadata = {
  title: "Studio Legale Giuliano | Eccellenza Legale dal 1940",
  description: "Assistenza e consulenza legale a privati, imprese e associazioni del terzo settore in materia di diritto amministrativo e civile.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className={`${inter.variable} ${playfair.variable}`}>
        <header className="site-header">
          <div className="container">
            <a href="/">
              <h2>Studio Legale Giuliano</h2>
            </a>
            <nav className="nav-links">
              <a href="/lo-studio" className="nav-link">Lo Studio</a>
              <a href="/aree-di-attivita" className="nav-link">Attività</a>
              <a href="/team" className="nav-link">Il Team</a>
              <a href="/contatti" className="nav-link">Contatti</a>
              <a href="/consulenza-ai" className="nav-link highlight">Consulenza AI ✨</a>
            </nav>
          </div>
        </header>
        
        <main style={{ minHeight: '80vh' }}>{children}</main>
        
        <footer className="site-footer">
          <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1.5rem' }}>
            <h3 style={{ color: 'var(--accent-color)', fontFamily: 'var(--font-playfair)', fontSize: '2rem' }}>Studio Legale Giuliano</h3>
            <p style={{ maxWidth: '600px', fontSize: '0.95rem' }}>
              Via Nizza n. 16, 96100 Siracusa <br/>
              T. 0931 22244 | Email: <a href="mailto:avvcvgiuliano@studiolegalegiuliano.it" style={{ color: '#fff', textDecoration: 'underline' }}>avvcvgiuliano@studiolegalegiuliano.it</a>
            </p>
            <div style={{ width: '100%', height: '1px', backgroundColor: 'rgba(255,255,255,0.1)', margin: '1rem 0' }}></div>
            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>&copy; {new Date().getFullYear()} Studio Legale Giuliano. Tutti i diritti riservati.</p>
          </div>
        </footer>
        
        <a href="https://wa.me/393388610486" className="whatsapp-float" target="_blank" rel="noopener noreferrer" aria-label="Contattaci su WhatsApp">
          <svg viewBox="0 0 32 32" width="35" height="35" fill="currentColor">
            <path d="M16 2a13.9 13.9 0 0 0-11.8 21.2L2 30l6.9-2.2A13.9 13.9 0 1 0 16 2zm0 25.4c-2.3 0-4.5-.6-6.4-1.7l-.5-.3-4.8 1.5 1.5-4.6-.3-.5A11.5 11.5 0 1 1 16 27.4zm6.3-8.6c-.3-.2-2-.1-2.3-.9-.1-.2-.2-.4-.4-.5-.2-.2-.5-.1-.7.1s-.8 1-1 1.2c-.2.2-.4.2-.7.1-.9-.4-2-1.1-2.8-2-.6-.7-1.1-1.5-1.4-2.4-.1-.3.1-.4.2-.6l.4-.5c.1-.2.2-.3.1-.5s-.8-2-1.1-2.4c-.3-.4-.5-.3-.7-.3h-.6c-.2 0-.6.1-.9.4-.3.4-1.2 1.2-1.2 2.8 0 1.7 1.3 3.3 1.5 3.5.2.2 2.4 3.7 5.8 5.1 2.3.9 3.3 1 4.5.8 1.3-.2 2.7-1.1 3.1-2.2.4-1 .4-1.9.3-2.1-.2-.1-.5-.2-.9-.4z"/>
          </svg>
        </a>
      </body>
    </html>
  );
}
