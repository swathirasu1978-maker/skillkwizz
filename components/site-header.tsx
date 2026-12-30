
"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Blog", href: "/blog" },
  { name: "Assessments in Secure Centers", href: "/services" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 z-50 w-full px-2 sm:px-4">
      <nav className="mx-auto max-w-[1440px] rounded-b-2xl bg-[#335f92] text-white shadow-lg">
        <div className="flex min-h-[90px] items-center justify-between gap-3 px-3 sm:px-5 lg:px-8">

          {/* SkillKwiz Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center"
            onClick={() => setIsMenuOpen(false)}
          >
            <Image
              src="/images/logo.png"
              alt="SkillKwiz Logo"
              width={220}
              height={75}
              priority
              className="h-auto w-[150px] sm:w-[175px] lg:w-[200px] object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden flex-1 items-center justify-center gap-3 lg:flex xl:gap-5">
            {navigation.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`group relative whitespace-nowrap py-3 text-sm font-medium transition-colors xl:text-base ${
                    active
                      ? "text-yellow-400"
                      : "text-white hover:text-yellow-300"
                  }`}
                >
                  {item.name}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 bg-yellow-400 transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Get Started */}
          <Link
            href="/services"
            className="hidden whitespace-nowrap rounded-full bg-[#f73e5d] px-5 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#df2949] lg:inline-flex xl:px-7"
          >
            Get Started
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex items-center justify-center p-2 text-white lg:hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="h-7 w-7" />
            ) : (
              <Menu className="h-7 w-7" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="flex flex-col border-t border-white/20 px-5 pb-5 pt-2 lg:hidden">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className={`border-b border-white/10 py-3 text-base font-medium transition-colors ${
                  pathname === item.href
                    ? "text-yellow-400"
                    : "text-white hover:text-yellow-300"
                }`}
              >
                {item.name}
              </Link>
            ))}

            <Link
              href="/services"
              onClick={() => setIsMenuOpen(false)}
              className="mt-4 rounded-full bg-[#f73e5d] py-3 text-center font-semibold text-white transition-colors hover:bg-[#df2949]"
            >
              Get Started
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
