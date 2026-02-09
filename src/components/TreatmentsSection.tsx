"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, Zap, Heart, Moon, Sun } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const treatments = [
  {
    id: "spa",
    title: "Signature Spa Treatments",
    description:
      "Our award-winning therapies combine ancient Eastern techniques with modern Western science.",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80",
    icon: Sparkles,
    link: "/treatments#spa",
  },
  {
    id: "meditation",
    title: "Meditation Programs",
    description:
      "Guided sessions ranging from beginner mindfulness to advanced transcendental practices.",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80",
    icon: Sun,
    link: "/treatments#meditation",
  },
  {
    id: "yoga",
    title: "Yoga & Movement",
    description:
      "Daily classes from sunrise flow to sunset restorative sessions, for all levels.",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80",
    icon: Heart,
    link: "/treatments#yoga",
  },
  {
    id: "holistic",
    title: "Holistic Therapies",
    description:
      "Energy work, sound healing, acupuncture, and traditional Chinese medicine consultations.",
    image:
      "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=800&q=80",
    icon: Moon,
    link: "/treatments#holistic",
  },
];

const TreatmentsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section title animation
      gsap.fromTo(
        ".treat-title",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: ".treat-title",
            start: "top 75%",
          },
        },
      );

      // Items stagger animation
      gsap.fromTo(
        itemsRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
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
      id="treatments"
      ref={sectionRef}
      className="section-padding bg-stone-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="treat-title text-center max-w-3xl mx-auto mb-16">
          <p className="text-stone-500 text-sm uppercase tracking-[0.2em] mb-4">
            Wellness Programs
          </p>
          <h2 className="section-title">
            Restore <span className="italic font-serif">Body, Mind</span> &
            Spirit
          </h2>
          <p className="section-subtitle">
            Our comprehensive wellness programs are designed by world-renowned
            practitioners to help you achieve lasting transformation.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {treatments.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => {
                itemsRef.current[index] = el;
              }}
              className="group bg-white overflow-hidden"
            >
              <div className="grid md:grid-cols-2">
                {/* Image */}
                <div className="aspect-[4/3] md:aspect-auto relative overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col justify-center">
                  <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center mb-4">
                    <item.icon size={24} className="text-stone-600" />
                  </div>
                  <h3 className="font-display text-2xl text-stone-800 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-stone-600 text-sm leading-relaxed mb-4">
                    {item.description}
                  </p>
                  <Link
                    href={item.link}
                    className="inline-flex items-center gap-2 text-stone-800 font-medium text-sm hover:gap-3 transition-all duration-300"
                  >
                    Learn More
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            href="/treatments"
            className="inline-flex items-center gap-2 px-8 py-4 bg-stone-800 text-white font-medium hover:bg-stone-700 transition-all duration-300"
          >
            View All Treatments
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TreatmentsSection;
