import type { Metadata } from "next";
import Image from "next/image";
import { Exo_2, Rajdhani } from "next/font/google";
import "./globals.css";

const exo2 = Exo_2({
  subsets: ["latin"],
  variable: "--font-exo2",
  weight: ["300", "400", "500", "600"],
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  variable: "--font-rajdhani",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "TxDx Secure - Agente Jimmy",
  description: "Asistente de voz seguro basado en ElevenLabs.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${exo2.variable} ${rajdhani.variable}`}>
      <body className="txdx-body antialiased">
        <div className="bg-grid" aria-hidden="true" />
        <div className="bg-glow-orange" aria-hidden="true" />
        <div className="bg-glow-blue" aria-hidden="true" />
        <div className="scanline" aria-hidden="true" />

        <header className="txdx-header">
          <div className="brand-wrap" aria-label="TxDx Secure">
            <Image
              src="/txdx-logo.png"
              alt="Logo TxDx Secure"
              width={42}
              height={42}
              className="brand-logo"
              priority
            />
            <div className="brand-text">
              <span className="brand-title">TxDx Secure</span>
              <span className="brand-sub">Intelligent Security Solutions</span>
            </div>
          </div>

          <div className="status-badge" aria-live="polite">
            <span className="status-dot" />
            Sistema activo
          </div>
        </header>

        <main className="app-main">{children}</main>

        <footer className="txdx-footer">
          <p className="footer-text">© 2026 <span>TxDx Secure</span> · Todos los derechos reservados</p>
        </footer>
      </body>
    </html>
  );
}

