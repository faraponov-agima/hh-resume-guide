import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Гид по сильному резюме | hh.ru",
  description:
    "Демо-лендинг hh.ru о том, как сделать резюме сильнее, показать опыт через результат и быстрее получать приглашения на интервью.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning className="antialiased">
      <body>{children}</body>
    </html>
  );
}
