
import type { Metadata } from "next";
import { Asimovian, Jost } from "next/font/google";
import "./globals.css";

const asimovian = Asimovian({
  variable: "--font-asimovian",
  subsets: ["latin"],
  weight: "400",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "SETTE",
  description: "77 HORAS DE MÚSICA NA REPRESA DE GUARAPIRANGA",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${asimovian.variable} ${jost.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-noite font-(family-name:--font-jost)">
        {children}
      </body>
    </html>
  );
}
