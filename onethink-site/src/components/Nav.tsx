"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`sticky top-0 z-30 backdrop-blur ${scrolled ? "bg-white/80 border-b border-black/10" : "bg-transparent"}`}>
      <nav className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo-onethink.svg" alt="OneThink" width={24} height={24} />
          <span className="font-semibold">OneThink</span>
        </Link>
        <div className="hidden md:flex items-center gap-6 text-sm text-gray-700">
          <a href="#features" className="hover:underline">功能</a>
          <a href="#how" className="hover:underline">工作原理</a>
          <a href="#pricing" className="hover:underline">定价</a>
          <a href="#faq" className="hover:underline">FAQ</a>
        </div>
      </nav>
    </header>
  );
}


