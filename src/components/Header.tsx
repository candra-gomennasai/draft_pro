"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Beranda", href: "/" },
    { name: "Pilihan Draf", href: "/draft" },
    { name: "Tentang", href: "/about" },
  ];

  return (
    <header className="w-full border-b border-zinc-800 bg-[#09090b]/90 backdrop-blur sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex flex-col group">
          <h1 className="text-xl font-black tracking-tighter uppercase italic text-white flex items-baseline group-hover:scale-105 transition-transform">
            Draft<span className="text-blue-500">Pro</span>
          </h1>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-1 sm:gap-4 bg-zinc-900/40 p-1 rounded-full border border-white/5">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-[0_2px_10px_rgba(37,99,235,0.3)]"
                    : "text-zinc-500 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Author Text (Extra clean) - Only shown if needed, currently hidden sm:inline covers it */}
      </div>
    </header>
  );
}
