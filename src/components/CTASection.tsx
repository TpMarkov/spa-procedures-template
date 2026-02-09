"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Phone, Mail } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CTASection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-stone-900/80" />
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-light text-white mb-6 leading-tight">
          Begin Your <span className="italic font-serif">Journey</span> to
          Wellness
        </h2>
        <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
          Whether you seek profound relaxation, deep healing, or transformative
          growth, our sanctuary awaits. Reserve your escape to tranquility.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/booking"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-stone-900 font-medium hover:bg-stone-100 transition-all duration-300"
          >
            Book Your Stay
            <ArrowRight size={20} />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-white font-medium border border-white/40 hover:bg-white/10 transition-all duration-300"
          >
            Contact Us
          </Link>
        </div>

        {/* Contact Info */}
        <div className="flex flex-wrap justify-center gap-8 mt-12 pt-8 border-t border-white/20">
          <div className="flex items-center gap-2 text-white/70">
            <Phone size={18} />
            <span className="text-sm">+1 (800) ZENITH-1</span>
          </div>
          <div className="flex items-center gap-2 text-white/70">
            <Mail size={18} />
            <span className="text-sm">reservations@zenithsancutary.com</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
