import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  display: "swap",
});

export const metadata = {
  title: "КАДЕ Е ОВА? 🇲🇰 — Дневна географска игра за Македонија",
  description:
    "Секој ден три нови локации од Македонија. Погоди каде се наоѓаат на мапата, собери до 15.000 поени и сподели го резултатот.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="mk" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-dvh bg-bg font-sans text-fg">{children}</body>
    </html>
  );
}
