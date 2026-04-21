import type { Metadata } from "next";
import "./globals.css";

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
      
      <body>{children}</body>
    </html>
  );
}
