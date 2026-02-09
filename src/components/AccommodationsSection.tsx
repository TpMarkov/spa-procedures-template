"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const accommodations = [
  {
    id: "wellness-rooms",
    title: "Wellness Rooms",
    description:
      "Our entry-level accommodation designed for mindful rest. Each room features a private meditation alcove and views of our sacred gardens.",
    price: "From $450",
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    features: ["45 sqm", "Garden View", "Meditation Alcove"],
  },
  {
    id: "suites",
    title: "Sanctuary Suites",
    description:
      "Spacious suites with separate living areas, private terrace, and en-suite wellness facilities. Perfect for extended stays.",
    price: "From $850",
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
    features: ["75 sqm", "Private Terrace", "Soaking Tub"],
  },
  {
    id: "villas",
    title: "Zen Villas",
    description:
      "Private villas with personal infinity pools, dedicated butler service, and complete privacy. The ultimate luxury wellness retreat.",
    price: "From $2,200",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
    features: ["150 sqm", "Private Pool", "Butler Service"],
  },
];

const AccommodationsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section title animation
      gsap.fromTo(
        ".acc-title",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: ".acc-title",
            start: "top 75%",
          },
        },
      );

      // Cards stagger animation
      gsap.fromTo(
        cardsRef.current.filter((el) => el !== null) as HTMLElement[],
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="accommodations"
      ref={sectionRef}
      className="section-padding bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="acc-title text-center max-w-3xl mx-auto mb-16">
          <p className="text-stone-500 text-sm uppercase tracking-[0.2em] mb-4">
            Accommodations
          </p>
          <h2 className="section-title">
            Your <span className="italic font-serif">Private Haven</span> for
            Restoration
          </h2>
          <p className="section-subtitle">
            Each accommodation has been designed as a sanctuary within the
            sanctuary, blending contemporary luxury with traditional Japanese
            aesthetics.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {accommodations.map((room, index) => (
            <div
              key={room.id}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="group"
            >
              <div className="bg-stone-50 overflow-hidden mb-6">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <Image
                    src={room.image}
                    alt={room.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 px-4 py-2 text-sm tracking-wide">
                    {room.price}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-2xl text-stone-800">
                  {room.title}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {room.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2">
                  {room.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 bg-stone-100 text-stone-600 text-xs uppercase tracking-wider"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/accommodations#${room.id}`}
                  className="inline-flex items-center gap-2 text-stone-800 font-medium text-sm hover:gap-3 transition-all duration-300"
                >
                  View Details
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-12">
          <Link
            href="/accommodations"
            className="inline-flex items-center gap-2 px-8 py-4 bg-stone-800 text-white font-medium hover:bg-stone-700 transition-all duration-300"
          >
            View All Accommodations
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AccommodationsSection;
