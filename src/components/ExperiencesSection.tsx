"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Users, Star } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    title: "Silent Retreat",
    subtitle: "5-Day Immersive Experience",
    description:
      "A transformative journey into profound silence, combining meditation, mindful eating, and nature walks.",
    duration: "5 Days",
    level: "All Levels",
    price: "$2,800",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80",
  },
  {
    title: "Ayurvedic Reset",
    subtitle: "7-Day Wellness Program",
    description:
      "Complete detoxification through ancient Ayurvedic practices, personalized treatments, and dietary guidance.",
    duration: "7 Days",
    level: "Intermediate",
    price: "$3,500",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
  },
  {
    title: "Couples Connection",
    subtitle: "3-Day Romantic Retreat",
    description:
      "Reignite your bond through shared wellness experiences, couples yoga, and intimate dining.",
    duration: "3 Days",
    level: "All Levels",
    price: "$2,200",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1529154036614-a60975f5c760?w=800&q=80",
  },
];

const ExperiencesSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".exp-title",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: ".exp-title",
            start: "top 75%",
          },
        },
      );

      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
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
      id="experiences"
      ref={sectionRef}
      className="section-padding bg-stone-900 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="exp-title text-center max-w-3xl mx-auto mb-16">
          <p className="text-stone-400 text-sm uppercase tracking-[0.2em] mb-4">
            Curated Experiences
          </p>
          <h2 className="section-title text-white">
            Transformative <span className="italic font-serif">Journeys</span>{" "}
            Await
          </h2>
          <p className="section-subtitle text-stone-300">
            Our signature retreat packages offer carefully curated experiences
            for deep healing and personal growth.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((exp, index) => (
            <div
              key={exp.title}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="group bg-stone-800 overflow-hidden"
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden relative">
                <Image
                  src={exp.image}
                  alt={exp.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>

              {/* Content */}
              <div className="p-8 space-y-4">
                <p className="text-stone-400 text-xs uppercase tracking-widest">
                  {exp.subtitle}
                </p>
                <h3 className="font-display text-2xl text-white">
                  {exp.title}
                </h3>
                <p className="text-stone-300 text-sm leading-relaxed">
                  {exp.description}
                </p>

                {/* Meta */}
                <div className="flex flex-wrap gap-4 text-xs text-stone-400 pt-4 border-t border-stone-700">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    {exp.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={14} />
                    {exp.level}
                  </div>
                  <div className="flex items-center gap-1">
                    <Star size={14} className="text-amber-400" />
                    {exp.rating}
                  </div>
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4">
                  <span className="text-2xl font-display text-white">
                    {exp.price}
                  </span>
                  <Link
                    href="/booking"
                    className="inline-flex items-center gap-2 text-white font-medium text-sm hover:gap-3 transition-all duration-300"
                  >
                    Book Now
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-12">
          <Link
            href="/experiences"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-stone-900 font-medium hover:bg-stone-100 transition-all duration-300"
          >
            View All Experiences
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ExperiencesSection;
