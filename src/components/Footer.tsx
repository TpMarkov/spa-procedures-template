"use client";

import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Twitter,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    explore: [
      { name: "Accommodations", href: "/accommodations" },
      { name: "Wellness Programs", href: "/treatments" },
      { name: "Dining", href: "/dining" },
      { name: "Experiences", href: "/experiences" },
      { name: "Gallery", href: "/gallery" },
    ],
    company: [
      { name: "About Us", href: "/about" },
      { name: "Our Philosophy", href: "/about#philosophy" },
      { name: "The Team", href: "/about#team" },
      { name: "Press", href: "/press" },
      { name: "Careers", href: "/careers" },
    ],
    support: [
      { name: "Contact Us", href: "/contact" },
      { name: "Booking FAQ", href: "/faq" },
      { name: "Getting Here", href: "/getting-here" },
      { name: "Accessibility", href: "/accessibility" },
      { name: "Privacy Policy", href: "/privacy" },
    ],
  };

  return (
    <footer className="bg-stone-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                <span className="font-display text-lg font-light tracking-wider text-white">
                  ZS
                </span>
              </div>
              <div>
                <span className="font-display text-xl tracking-widest text-white">
                  ZENITH
                </span>
                <p className="text-[10px] uppercase tracking-[0.3em] text-stone-400">
                  Sanctuary
                </p>
              </div>
            </Link>
            <p className="text-stone-400 mb-6 leading-relaxed max-w-sm">
              An award-winning sanctuary where ancient wisdom meets modern
              luxury. Discover your path to inner peace and renewed vitality.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-display text-lg mb-6 text-white">Explore</h4>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-stone-400 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display text-lg mb-6 text-white">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-stone-400 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg mb-6 text-white">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="text-stone-500 mt-0.5 flex-shrink-0"
                />
                <span className="text-stone-400 text-sm">
                  1 Zenith Mountain Road
                  <br />
                  Serenity Valley, CA 95432
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-stone-500 flex-shrink-0" />
                <span className="text-stone-400 text-sm">
                  +1 (800) ZENITH-1
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-stone-500 flex-shrink-0" />
                <span className="text-stone-400 text-sm">
                  reservations@zenithsancutary.com
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-stone-500 text-sm">
              © {currentYear} Zenith Sanctuary. All rights reserved.
            </p>
            <div className="flex gap-6">
              {footerLinks.support.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-stone-500 hover:text-white transition-colors text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
