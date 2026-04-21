import type { Metadata } from "next";
import { Manrope, Noto_Sans_SC } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-display",
});

const notoSansSc = Noto_Sans_SC({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "来源猜猜看",
  description: "读一段帖子内容，猜它来自哪个社区。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${notoSansSc.variable}`}>{children}</body>
    </html>
  );
}
