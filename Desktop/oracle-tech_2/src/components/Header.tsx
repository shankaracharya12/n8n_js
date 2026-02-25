
"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export default function Header() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    // Check local storage or system preference
    const saved = localStorage.getItem("oracle-theme");
    let initialTheme: "dark" | "light" = "dark";
    if (saved === "light" || saved === "dark") {
      initialTheme = saved as "dark" | "light";
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      initialTheme = "dark";
    } else {
      initialTheme = "light";
    }
    setTimeout(() => setTheme(initialTheme), 0);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("oracle-theme", theme);
  }, [theme]);

  const headerClass = "border-b backdrop-blur bg-black";
  const navLinkClass = "hidden items-center gap-6 text-sm md:flex";
  const navLinkHover = "hover:opacity-90 text-white";
  const contactBtnClass = "rounded-full border border-red-600 bg-red-600 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-white";
  
  return (
    <header className={headerClass}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/oracle-tech-logo.png"
            alt="Oracle Tech Logo"
            width={40}
            height={40}
            className="h-10 w-10 object-contain rounded bg-white p-1"
            priority
          />
          <div className="leading-tight">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white">Oracle</p>
            <p className="text-lg font-semibold tracking-[0.18em] text-white">TECH</p>
          </div>
        </Link>

        <nav className={navLinkClass}>
          <Link href="/" className={navLinkHover}>
            Home
          </Link>
          <Link href="/about" className={navLinkHover}>
            About
          </Link>
          <div className="relative group">
            <button 
              onClick={() => setServicesOpen(!servicesOpen)}
              className={`${navLinkHover} flex items-center gap-1`}
            >
              Services
              <span className={`text-xs transition-transform ${servicesOpen ? 'rotate-180' : ''}`}>▼</span>
            </button>
            <div className="absolute left-0 mt-0 w-48 bg-gray-900 border border-gray-700 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
              <Link href="#wholesale" className="block px-4 py-2 text-white hover:bg-red-600 hover:text-white">
                Wholesale Electronics
              </Link>
              <Link href="#software" className="block px-4 py-2 text-white hover:bg-red-600 hover:text-white">
                Software Publishing
              </Link>
              <Link href="#programming" className="block px-4 py-2 text-white hover:bg-red-600 hover:text-white">
                Programming
              </Link>
              <Link href="#ai-automation" className="block px-4 py-2 text-white hover:bg-red-600 hover:text-white">
                AI Automation & Bots
              </Link>
              <Link href="#security" className="block px-4 py-2 text-white hover:bg-red-600 hover:text-white">
                Security Systems
              </Link>
               
            </div>
          </div>
          <Link href="/blog" className={navLinkHover}>
            Blog
          </Link>
          <Link href="/contact" className={navLinkHover}>
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-4">
            <ThemeToggle />
            
            <Link
                href="/contact"
                className={`${contactBtnClass} hidden md:block`}
            >
                Contact
            </Link>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex flex-col gap-1.5 text-white"
              aria-label="Toggle menu"
            >
              <span className="w-6 h-0.5 bg-white block"></span>
              <span className="w-6 h-0.5 bg-white block"></span>
              <span className="w-6 h-0.5 bg-white block"></span>
            </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-black border-t border-gray-700">
          <nav className="flex flex-col gap-4 px-6 py-4">
            <Link href="/" className="text-white hover:text-red-600" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
            <Link href="/about" className="text-white hover:text-red-600" onClick={() => setMenuOpen(false)}>
              About
            </Link>
            <div>
              <button 
                onClick={() => setServicesOpen(!servicesOpen)}
                className="text-white hover:text-red-600 flex items-center gap-2 w-full"
              >
                Services
                <span className={`text-xs transition-transform ${servicesOpen ? 'rotate-180' : ''}`}>▼</span>
              </button>
              {servicesOpen && (
                <div className="flex flex-col gap-2 mt-2 ml-4 border-l border-gray-700 pl-4">
                  <Link href="#wholesale" className="text-white hover:text-red-600" onClick={() => setMenuOpen(false)}>
                    Wholesale Electronics
                  </Link>
                  <Link href="#software" className="text-white hover:text-red-600" onClick={() => setMenuOpen(false)}>
                    Software Publishing
                  </Link>
                  <Link href="#programming" className="text-white hover:text-red-600" onClick={() => setMenuOpen(false)}>
                    Programming
                  </Link>
                  <Link href="#ai-automation" className="text-white hover:text-red-600" onClick={() => setMenuOpen(false)}>
                    AI Automation & Bots
                  </Link>
                  <Link href="#security" className="text-white hover:text-red-600" onClick={() => setMenuOpen(false)}>
                    Security Systems
                  </Link>
                </div>
              )}
            </div>
            <Link href="/blog" className="text-white hover:text-red-600" onClick={() => setMenuOpen(false)}>
              Blog
            </Link>
            <Link href="/contact" className="text-white hover:text-red-600" onClick={() => setMenuOpen(false)}>
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
