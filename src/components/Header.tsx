"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigation = [
    { name: "Sanctuary", href: "/#about" },
    {
      name: "Stay",
      href: "/accommodations",
      dropdown: [
        { name: "Suites", href: "/accommodations#suites" },
        { name: "Villas", href: "/accommodations#villas" },
        { name: "Wellness Rooms", href: "/accommodations#wellness-rooms" },
      ],
    },
    {
      name: "Wellness",
      href: "/treatments",
      dropdown: [
        { name: "Spa Treatments", href: "/treatments#spa" },
        { name: "Meditation", href: "/treatments#meditation" },
        { name: "Yoga Programs", href: "/treatments#yoga" },
        { name: "Holistic Therapies", href: "/treatments#holistic" },
      ],
    },
    { name: "Dining", href: "/dining" },
    { name: "Experiences", href: "/experiences" },
    { name: "Gallery", href: "/gallery" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "bg-white/98 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      {/* Main Header */}
      <div
        className={`transition-all duration-500 ${
          isScrolled ? "bg-white/98 backdrop-blur-md py-4" : "py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isScrolled
                    ? "bg-stone-800 text-white"
                    : "bg-white/90 text-stone-800"
                }`}
              >
                <span className="font-display text-lg font-light tracking-wider">
                  ZS
                </span>
              </div>
              <div className="flex flex-col">
                <span
                  className={`font-display text-lg tracking-widest transition-all duration-300 ${
                    isScrolled ? "text-stone-800" : "text-white"
                  }`}
                >
                  ZENITH
                </span>
                <span
                  className={`text-[10px] uppercase tracking-[0.3em] transition-all duration-300 ${
                    isScrolled ? "text-stone-500" : "text-white/70"
                  }`}
                >
                  Sanctuary
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navigation.map((item) => (
                <div key={item.name} className="relative group">
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1 text-sm uppercase tracking-widest transition-all duration-300 hover:opacity-70 ${
                      isScrolled ? "text-stone-600" : "text-white"
                    }`}
                  >
                    {item.name}
                    {item.dropdown && <ChevronDown size={14} />}
                  </Link>
                  {item.dropdown && (
                    <div className="absolute top-full left-0 pt-4 opacity-0 invisible transform translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300">
                      <div className="bg-white rounded-sm shadow-xl overflow-hidden min-w-[200px]">
                        {item.dropdown.map((subItem) => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            className="block px-4 py-3 text-sm text-stone-600 hover:bg-stone-50 hover:text-stone-900 transition-colors"
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-4">
              <Link
                href="/booking"
                className={`px-6 py-3 text-sm uppercase tracking-widest transition-all duration-300 ${
                  isScrolled
                    ? "bg-stone-800 text-white hover:bg-stone-700"
                    : "bg-white text-stone-800 hover:bg-stone-100"
                }`}
              >
                Book Stay
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X
                  size={24}
                  className={`${isScrolled ? "text-stone-800" : "text-white"}`}
                />
              ) : (
                <Menu
                  size={24}
                  className={`${isScrolled ? "text-stone-800" : "text-white"}`}
                />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 top-[72px] bg-white transform transition-transform duration-500 overflow-y-auto ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="px-4 py-8 space-y-4">
          {navigation.map((item) => (
            <div key={item.name}>
              <Link
                href={item.href}
                className="block py-3 text-lg text-stone-800 border-b border-stone-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
              {item.dropdown && (
                <div className="pl-4 space-y-2 mt-2">
                  {item.dropdown.map((subItem) => (
                    <Link
                      key={subItem.name}
                      href={subItem.href}
                      className="block py-2 text-stone-600"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {subItem.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link
            href="/booking"
            className="block w-full text-center py-4 bg-stone-800 text-white mt-8"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Book Your Stay
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
