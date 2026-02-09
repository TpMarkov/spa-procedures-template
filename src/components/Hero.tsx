"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero content animation
      gsap.fromTo(
        ".hero-text",
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.2, stagger: 0.2, ease: "power3.out" },
      );

      gsap.fromTo(
        ".hero-btn",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.8, ease: "power3.out" },
      );

      gsap.fromTo(
        ".hero-scroll",
        { opacity: 0 },
        { opacity: 1, duration: 1, delay: 1.5, ease: "power2.out" },
      );

      // Parallax effect on scroll
      gsap.to(imageRef.current, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <div ref={imageRef} className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1920&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-900/40 via-stone-900/20 to-stone-900/60" />
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center"
      >
        <div className="max-w-4xl mx-auto">
          {/* Tagline */}
          <p className="hero-text text-white/80 text-sm uppercase tracking-[0.3em] mb-6">
            Welcome to
          </p>

          {/* Main Heading */}
          <h1 className="hero-text font-display text-4xl md:text-5xl lg:text-7xl font-light text-white mb-8 leading-tight">
            Discover Your <span className="italic font-serif">Inner Calm</span>
            <br />
            at Zenith Sanctuary
          </h1>

          {/* Subheading */}
          <p className="hero-text text-lg md:text-xl text-white/90 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            An award-winning sanctuary where ancient wisdom meets modern luxury.
            Immerse yourself in transformative wellness experiences surrounded
            by pristine nature.
          </p>

          {/* CTAs */}
          <div className="hero-btn flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-stone-800 font-medium tracking-wide hover:bg-stone-100 transition-all duration-300"
            >
              Book Your Retreat
              <ArrowRight size={20} className="ml-2" />
            </Link>
            <Link
              href="/experiences"
              className="inline-flex items-center justify-center px-8 py-4 bg-transparent text-white font-medium tracking-wide border border-white/50 hover:bg-white/10 transition-all duration-300"
            >
              Explore Experiences
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="hero-scroll absolute bottom-12 left-1/2 -translate-x-1/2">
          <div className="flex flex-col items-center gap-2 text-white/60">
            <span className="text-xs uppercase tracking-widest">Discover</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-white/60 to-transparent" />
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-stone-50 to-transparent" />
    </section>
  );
};

export default Hero;
