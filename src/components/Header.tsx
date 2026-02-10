"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";

interface NavItem {
  name: string;
  href: string;
  dropdown?: { name: string; href: string }[];
}

const navigation: NavItem[] = [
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

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setOpenDropdown(null);
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  };

  const toggleDropdown = (e: React.MouseEvent, name: string) => {
    e.preventDefault();
    e.stopPropagation();
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const isLightBackground = isScrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-sm shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div
          className={`transition-all duration-300 ${
            isScrolled ? "bg-white/95 backdrop-blur-sm py-3" : "py-5"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <Link href="/" className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${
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
                    className={`font-display text-lg tracking-widest transition-colors duration-300 ${
                      isScrolled ? "text-stone-800" : "text-white"
                    }`}
                  >
                    ZENITH
                  </span>
                  <span
                    className={`text-[10px] uppercase tracking-[0.3em] transition-colors duration-300 ${
                      isScrolled ? "text-stone-500" : "text-white/70"
                    }`}
                  >
                    Sanctuary
                  </span>
                </div>
              </Link>

              {/* Desktop Navigation */}
              <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
                {navigation.map((item) => (
                  <div key={item.name} className="relative group">
                    <Link
                      href={item.href}
                      className={`flex items-center gap-1 text-sm uppercase tracking-widest transition-colors duration-300 hover:opacity-70 ${
                        isScrolled ? "text-stone-600" : "text-white"
                      }`}
                    >
                      {item.name}
                      {item.dropdown && <ChevronDown size={12} />}
                    </Link>
                    {item.dropdown && (
                      <div className="absolute top-full left-0 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                        <div className="bg-white rounded-sm shadow-xl overflow-hidden min-w-[180px]">
                          {item.dropdown.map((subItem) => (
                            <Link
                              key={subItem.name}
                              href={subItem.href}
                              className="block px-4 py-2.5 text-sm text-stone-600 hover:bg-stone-50 hover:text-stone-900 transition-colors"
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

              {/* Desktop CTA */}
              <div className="hidden lg:flex items-center">
                <Link
                  href="/booking"
                  className={`px-5 py-2.5 text-sm uppercase tracking-widest transition-colors duration-300 ${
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
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <X
                    size={24}
                    className={isScrolled ? "text-stone-800" : "text-white"}
                  />
                ) : (
                  <Menu
                    size={24}
                    className={isScrolled ? "text-stone-800" : "text-white"}
                  />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-stone-900/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          mobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={handleNavClick}
      />

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-xs bg-white shadow-2xl transform transition-transform duration-300 ease-out lg:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Menu Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-100">
          <span className="text-xs font-semibold tracking-widest text-stone-400 uppercase">
            Menu
          </span>
          <button
            onClick={handleNavClick}
            className="p-2 -mr-2 rounded-full hover:bg-stone-100 transition-colors"
            aria-label="Close menu"
          >
            <X size={22} className="text-stone-600" />
          </button>
        </div>

        {/* Menu Content */}
        <div className="overflow-y-auto h-full pb-24">
          <nav className="px-3 py-4">
            {navigation.map((item) => (
              <div key={item.name} className="border-b border-stone-50">
                {item.dropdown ? (
                  <div>
                    <button
                      onClick={(e) => toggleDropdown(e, item.name)}
                      className="flex items-center justify-between w-full px-3 py-4 text-left text-stone-800 transition-colors"
                    >
                      <span className="text-base font-light">{item.name}</span>
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-200 ${
                          openDropdown === item.name ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-250 ${
                        openDropdown === item.name
                          ? "max-h-64 opacity-100"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="pb-2">
                        {item.dropdown.map((subItem) => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            onClick={handleNavClick}
                            className="block px-8 py-3 text-sm text-stone-600 transition-colors hover:text-stone-900 hover:bg-stone-50"
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    onClick={handleNavClick}
                    className="block px-3 py-4 text-base text-stone-800 transition-colors hover:text-stone-600"
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="px-4 pt-4">
            <Link
              href="/booking"
              onClick={handleNavClick}
              className="block w-full py-3.5 text-center text-white text-sm font-medium tracking-wide bg-stone-800 rounded-lg transition-colors hover:bg-stone-700"
            >
              Book Your Stay
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
