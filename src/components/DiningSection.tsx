"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const diningOptions = [
  {
    name: "Kaiseiki",
    type: "Fine Dining",
    description:
      "Our signature restaurant serving traditional Japanese kaiseki cuisine with a modern interpretation. Each course is a work of art.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    hours: "Dinner: 6PM - 10PM",
    dressCode: "Smart Casual",
  },
  {
    name: "The Teahouse",
    type: "Wellness Café",
    description:
      "A serene space for therapeutic teas, light healthy bites, and our famous longevity elixirs.",
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80",
    hours: "Daily: 7AM - 8PM",
    dressCode: "Casual",
  },
  {
    name: "Farm Table",
    type: "Organic Dining",
    description:
      "Experience farm-to-table dining with ingredients harvested from our own organic gardens.",
    image:
      "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=800&q=80",
    hours: "Lunch: 12PM - 3PM",
    dressCode: "Casual Elegant",
  },
];

const DiningSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".dine-title",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: ".dine-title",
            start: "top 75%",
          },
        },
      );

      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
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
    <section id="dining" ref={sectionRef} className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="dine-title text-center max-w-3xl mx-auto mb-16">
          <p className="text-stone-500 text-sm uppercase tracking-[0.2em] mb-4">
            Culinary Excellence
          </p>
          <h2 className="section-title">
            <span className="italic font-serif">Nourish</span> Your Body
          </h2>
          <p className="section-subtitle">
            Every meal at Zenith Sanctuary is crafted to support your wellness
            journey, using ingredients grown in our own organic gardens.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {diningOptions.map((venue, index) => (
            <div
              key={venue.name}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="group"
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden relative mb-6">
                <Image
                  src={venue.image}
                  alt={venue.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 text-xs uppercase tracking-wider">
                  {venue.type}
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <h3 className="font-display text-2xl text-stone-800">
                  {venue.name}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {venue.description}
                </p>

                {/* Details */}
                <div className="flex flex-wrap gap-4 text-xs text-stone-500">
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    {venue.hours}
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin size={14} />
                    {venue.dressCode}
                  </div>
                </div>

                <Link
                  href="/dining"
                  className="inline-flex items-center gap-2 text-stone-800 font-medium text-sm hover:gap-3 transition-all duration-300"
                >
                  Explore Menu
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DiningSection;
