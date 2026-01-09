"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Globe, Languages } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/translator", label: "AI Translator" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#E2E8F0] shadow-govt">
      <div className="bg-gradient-to-r from-[#FF9933] via-white to-[#138808] h-1" />
      
      <div className="bg-[#000080] text-white text-xs py-1.5">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <span className="flex items-center gap-2">
            <Globe className="w-3 h-3" />
            Government of India | भारत सरकार
          </span>
          <span className="hidden sm:flex items-center gap-2">
            <Languages className="w-3 h-3" />
            Accessible in 13+ Indian Languages
          </span>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FF9933] via-white to-[#138808] flex items-center justify-center shadow-md">
                <div className="w-8 h-8 rounded-full border-2 border-[#06038D] flex items-center justify-center">
                  <div className="w-2 h-2 bg-[#06038D] rounded-full" />
                </div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-[#000080] leading-tight">
                  Digital India
                </h1>
                <p className="text-[10px] text-[#138808] font-medium tracking-wide">
                  Power to Empower
                </p>
              </div>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-[#000080] hover:text-[#138808] hover:bg-[#FFF5EB] rounded-md transition-all duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/translator"
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-[#138808] text-white text-sm font-medium rounded-md hover:bg-[#0f6606] transition-colors shadow-sm"
            >
              <Languages className="w-4 h-4" />
              Translate
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#000080] hover:bg-[#FFF5EB] rounded-md transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 pb-4 border-t border-[#E2E8F0]"
            >
              <div className="flex flex-col gap-1 pt-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-3 text-sm font-medium text-[#000080] hover:text-[#138808] hover:bg-[#FFF5EB] rounded-md transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/translator"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 flex items-center justify-center gap-2 px-4 py-3 bg-[#138808] text-white text-sm font-medium rounded-md hover:bg-[#0f6606] transition-colors"
                >
                  <Languages className="w-4 h-4" />
                  Translate Now
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
