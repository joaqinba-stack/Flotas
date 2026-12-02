import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./ds-blueprint.css";

// Inter es la tipografía de Netsun (netsun.com.py), el cliente de este
// despliegue. Va por next/font y no por @import a fonts.googleapis.com: así se
// autoaloja en el build y no agrega una request bloqueante por pantalla.
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Flotas Netsun — Gestión de flota",
  description: "Plataforma de gestión y monitoreo de flota vehicular de Netsun",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // La variable la usan tanto .ds como el body de globals.css: toda la app
  // queda en Inter.
  return (
    <html lang="es" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
