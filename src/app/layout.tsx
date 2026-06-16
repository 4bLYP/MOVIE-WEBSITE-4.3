import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CINEMA ARCHIVE · 经典电影档案馆",
  description: "探索影史经典 · 复古未来主义电影数据库",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
