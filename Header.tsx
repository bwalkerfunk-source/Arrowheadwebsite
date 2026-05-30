"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Menu, X } from "lucide-react";

const navItems = [
  { label: "About Us", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/#contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative z-[11]">
      {/* Top bar — dark blue, full width */}
      <div className="bg-[#1e5f7a] w-full">
        <div className="max-w-[1320px] mx-auto px-5 py-2 flex items-center justify-between">
          <a
            href="https://www.google.com/maps/search/?api=1&query=239+Arrowhead+Blvd+Jonesboro+GA+30236"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-white text-[14px] no-underline hover:opacity-80 transition-opacity"
          >
            <MapPin size={14} className="shrink-0" />
            239 Arrowhead Blvd, Jonesboro, GA 30236
          </a>
          <a
            href="tel:7704783013"
            className="flex items-center gap-1.5 text-white text-[14px] no-underline hover:opacity-80 transition-opacity"
          >
            <Phone size={14} className="shrink-0" />
            (770) 478-3013
          </a>
        </div>
      </div>

      {/* Main nav bar — white */}
      <div className="bg-white shadow-sm w-full">
        <div className="max-w-[1320px] mx-auto px-5 py-3 flex items-center justify-between">
          {/* Logo + name */}
          <Link href="/" aria-label="Arrowhead Post Acute Home" className="flex items-center gap-3 no-underline flex-1 min-w-0">
            <Image
              src="/images/Arrowheadlogo.png"
              alt="Arrowhead Post Acute"
              width={160}
              height={140}
              priority
              className="h-[52px] lg:h-[64px] w-auto shrink-0"
            />
            <div className="flex flex-col leading-tight min-w-0">
              <span className="text-[22px] lg:text-[36px] font-bold text-[#1e5f7a] tracking-wide leading-none">ARROWHEAD</span>
              <span className="text-[12px] lg:text-[18px] font-semibold text-[#4a8faa] uppercase tracking-widest">POST ACUTE</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6 xl:gap-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[#1e5f7a] text-[18px] xl:text-[24px] font-semibold no-underline hover:text-[#4a8faa] transition-colors whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              className="bg-[#1e5f7a] text-white text-[14px] xl:text-[15px] font-bold uppercase rounded-[57px] px-5 xl:px-6 py-2.5 hover:opacity-90 transition-opacity no-underline whitespace-nowrap"
            >
              Get In Touch
            </Link>
          </nav>

          {/* Mobile/tablet hamburger */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 text-[#1e5f7a] hover:text-[#4a8faa] transition-colors"
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile nav overlay */}
      {mobileOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg z-50 border-t border-gray-100">
          <nav aria-label="Mobile navigation" className="flex flex-col py-2">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-5 py-3 text-[#1e5f7a] text-[18px] font-semibold hover:bg-gray-50 transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="https://www.google.com/maps/search/?api=1&query=239+Arrowhead+Blvd+Jonesboro+GA+30236"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 px-5 py-3 text-[#1e5f7a] text-[18px] font-semibold hover:bg-gray-50 transition-colors"
            >
              <MapPin size={18} className="shrink-0" />
              Directions
            </a>
            <a
              href="tel:7704783013"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 px-5 py-3 text-[#1e5f7a] text-[18px] font-semibold hover:bg-gray-50 transition-colors"
            >
              <Phone size={18} className="shrink-0" />
              (770) 478-3013
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
