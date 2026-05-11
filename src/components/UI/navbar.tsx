"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about-us" },
  { name: "Our Services", href: "/our-services" },
  { name: "Our Team", href: "/our-team" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800/50 bg-slate-950/85 backdrop-blur-xl text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
        <Link href="/" className="flex items-center">
          <Image
            src="/navbar/logo.png"
            alt="Geovasi Logo"
            width={220}
            height={50}
            priority
            className="hidden md:block h-auto w-36 lg:w-44"
          />

          <Image
            src="/navbar/Logo Kecil.png"
            alt="Geovasi Logo Small"
            width={70}
            height={70}
            priority
            className="block md:hidden h-14 w-14 object-contain"
          />
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-2 lg:gap-4">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`rounded-xl px-4 py-2 text-sm lg:text-base font-medium transition ${
                  isActive
                    ? "bg-cyan-500/15 text-cyan-300 border border-cyan-400/30"
                    : "text-slate-200 hover:bg-cyan-500/10 hover:text-cyan-300"
                }`}
              >
                {item.name}
              </Link>
            );
          })}

          <Link
            href="/contact"
            className={`ml-3 rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
              pathname === "/contact"
                ? "bg-cyan-400 text-slate-950"
                : "bg-cyan-500 text-white hover:bg-cyan-400"
            }`}
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden rounded-xl border border-slate-700 p-2 text-slate-200 hover:bg-slate-800 transition"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-800 bg-slate-950 px-4 py-4 space-y-3">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block rounded-lg px-4 py-2 text-slate-200 hover:bg-slate-800"
            >
              {item.name}
            </Link>
          ))}

          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="block rounded-lg bg-cyan-500 px-4 py-2 text-center font-semibold text-white hover:bg-cyan-400"
          >
            Contact Us
          </Link>
        </div>
      )}
    </header>
  );
}
