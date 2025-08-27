import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OneThink · AI 聚合问答 | 更稳定、更可靠",
  description: "OneThink 通过聚合多家大模型并选优返回，提供更稳定与更高质量的回答。",
  keywords: ["OneThink", "AI 聚合", "Aggregator Chat", "大模型选优", "SSE"],
  openGraph: {
    title: "OneThink · AI 聚合问答",
    description: "聚合多模型，投票/加权选优，稳定高质的聊天体验。",
    url: "https://onethink.example.com",
    siteName: "OneThink",
    locale: "zh_CN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OneThink · AI 聚合问答",
    description: "聚合多模型，投票/加权选优，稳定高质的聊天体验。",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-900`}>
        <Nav />
        {children}
      </body>
    </html>
  );
}
