import type { Metadata } from "next";
import { MuseoModerno } from "next/font/google";
import "./globals.css";

const museoModerno = MuseoModerno({
  variable: "--font-museo-moderno",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Plango",
  description:
    "Plango - planeje o seu amanhça, hoje. Desenvolvido por Élen Brodt",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${museoModerno.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col pb-4">{children}</body>
    </html>
  );
}
