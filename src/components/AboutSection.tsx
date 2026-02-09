"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Leaf, Wind, Sun } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const features = [
    {
      icon: Wind,
      title: "Mindful Silence",
      description:
        "Experience profound stillness in our specially designed meditation spaces",
    },
    {
      icon: Sun,
      title: "Natural Light",
      description:
        "Architectural spaces crafted to maximize harmony with the sun's journey",
    },
    {
      icon: Leaf,
      title: "Organic Elements",
      description:
        "Surrounded by carefully curated gardens and natural landscapes",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image reveal animation
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, clipPath: "inset(0 100% 0 0)" },
        {
          opacity: 1,
          clipPath: "inset(0 0% 0 0)",
          duration: 1.5,
          ease: "power4.out",
          scrollTrigger: {
            trigger: imageRef.current,
            start: "top 75%",
          },
        },
      );

      // Content reveal animation
      gsap.fromTo(
        contentRef.current?.children || [],
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 70%",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-padding bg-stone-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image */}
          <div ref={imageRef} className="relative">
            <div className="aspect-[4/5] rounded-sm overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
                alt="Zenith Sanctuary Interior"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-8 -right-8 bg-white p-8 shadow-xl max-w-xs hidden lg:block">
              <p className="font-display text-4xl font-light text-stone-800 mb-2">
                15+
              </p>
              <p className="text-sm text-stone-500 uppercase tracking-widest">
                Years of Excellence
              </p>
            </div>
          </div>

          {/* Right - Content */}
          <div ref={contentRef} className="lg:pl-8">
            <p className="text-stone-500 text-sm uppercase tracking-[0.2em] mb-4">
              Our Sanctuary
            </p>

            <h2 className="section-title">
              Where Ancient Wisdom{" "}
              <span className="italic font-serif">Meets</span> Modern Luxury
            </h2>

            <p className="section-subtitle">
              Nestled in pristine mountains, Zenith Sanctuary offers a
              transformative escape from the ordinary. Our philosophy blends
              centuries-old wellness traditions with contemporary luxury to
              create an unparalleled healing experience.
            </p>

            <p className="text-stone-600 mb-8 leading-relaxed">
              Since our founding in 2009, we have been dedicated to helping our
              guests find balance, peace, and renewed vitality. Every detail of
              our sanctuary has been thoughtfully designed to support your
              wellness journey—from our precision-engineered silence rooms to
              our organic gardens that supply our award-winning restaurant.
            </p>

            {/* Features */}
            <div className="space-y-6 mb-10">
              {features.map((feature, index) => (
                <div key={feature.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center flex-shrink-0">
                    <feature.icon size={20} className="text-stone-600" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-stone-800 mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-stone-500 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-stone-800 font-medium hover:gap-4 transition-all duration-300"
            >
              Discover Our Story
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
