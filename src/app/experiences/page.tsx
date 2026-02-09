"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, Calendar, Users, Star, Clock, Check } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ExperiencesPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  const experiences = [
    {
      title: "Silent Retreat",
      subtitle: "5-Day Immersive Experience",
      tagline: "Into the Stillness",
      description:
        "A transformative journey into profound silence, combining meditation, mindful eating, and nature walks. Perfect for those seeking deep inner peace.",
      duration: "5 Days",
      level: "All Levels",
      price: "$2,800",
      rating: 4.9,
      image:
        "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&q=80",
      highlights: [
        "Daily guided meditation (4+ hours)",
        "Silent meals in solitude",
        "Nature walks in sacred gardens",
        "One-on-one with meditation master",
        "Accommodation in Wellness Room",
      ],
    },
    {
      title: "Ayurvedic Reset",
      subtitle: "7-Day Wellness Program",
      tagline: "Ancient Wisdom, Modern Healing",
      description:
        "Complete detoxification through ancient Ayurvedic practices, personalized treatments, and dietary guidance. Restore balance to your doshas.",
      duration: "7 Days",
      level: "Intermediate",
      price: "$3,500",
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&q=80",
      highlights: [
        "Daily Ayurvedic treatments",
        "Personalized dosha consultation",
        "Organic Ayurvedic cuisine",
        "Yoga and pranayama sessions",
        "Accommodation in Sanctuary Suite",
      ],
    },
    {
      title: "Couples Connection",
      subtitle: "3-Day Romantic Retreat",
      tagline: "Rekindle Your Bond",
      description:
        "Reignite your bond through shared wellness experiences, couples yoga, and intimate dining. A journey of connection and renewal.",
      duration: "3 Days",
      level: "All Levels",
      price: "$2,200",
      rating: 4.9,
      image:
        "https://images.unsplash.com/photo-1529154036614-a60975f5c760?w=1200&q=80",
      highlights: [
        "Couples massage treatment",
        "Private yoga session",
        "Romantic dining experiences",
        "Sunset meditation together",
        "Accommodation in Sanctuary Suite",
      ],
    },
    {
      title: "Detox & Cleanse",
      subtitle: "5-Day Reset Program",
      tagline: "Renew from Within",
      description:
        "A comprehensive detox program combining juice cleansing, lymphatic treatments, and gentle movement to reset your body systems.",
      duration: "5 Days",
      level: "Intermediate",
      price: "$3,200",
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?w=1200&q=80",
      highlights: [
        "Daily juice cleanse program",
        "Lymphatic drainage treatments",
        "Infrared sauna sessions",
        "Gentle yoga and stretching",
        "Accommodation in Wellness Room",
      ],
    },
    {
      title: "Executive Wellness",
      subtitle: "3-Day Intensive",
      tagline: "Peak Performance Reset",
      description:
        "Designed for busy executives, this program combines stress management, cognitive enhancement, and physical renewal for optimal performance.",
      duration: "3 Days",
      level: "All Levels",
      price: "$2,800",
      rating: 4.9,
      image:
        "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=1200&q=80",
      highlights: [
        "Neurofeedback training",
        "Executive coaching session",
        "Deep tissue massage",
        "Cognitive enhancement workshop",
        "Accommodation in Zen Villa",
      ],
    },
    {
      title: "Weight & Vitality",
      subtitle: "14-Day Transformation",
      tagline: "Sustainable Transformation",
      description:
        "A comprehensive program combining nutritional counseling, fitness training, and wellness treatments for lasting health improvements.",
      duration: "14 Days",
      level: "Intermediate",
      price: "$7,500",
      rating: 4.9,
      image:
        "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&q=80",
      highlights: [
        "Personal nutrition plan",
        "Daily fitness sessions",
        "Weekly body composition analysis",
        "Life coaching sessions",
        "Accommodation in Zen Villa",
      ],
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".exp-hero-text",
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.2 },
      );

      gsap.fromTo(
        ".exp-card",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.15,
          scrollTrigger: {
            trigger: ".exp-grid",
            start: "top 70%",
          },
        },
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef}>
      <Header />

      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1920&q=80)",
            }}
          />
          <div className="absolute inset-0 bg-stone-900/50" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="exp-hero-text text-white/80 text-sm uppercase tracking-[0.3em] mb-6">
            Curated Experiences
          </p>
          <h1 className="exp-hero-text font-display text-4xl md:text-5xl text-white mb-8 leading-tight">
            Transformative <span className="italic font-serif">Journeys</span>
          </h1>
          <p className="exp-hero-text text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
            Our signature retreat packages offer carefully curated experiences
            for deep healing and personal growth.
          </p>
        </div>
      </section>

      {/* Experiences Grid */}
      <section className="exp-grid section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {experiences.map((exp, index) => (
              <div
                key={exp.title}
                className="exp-card group bg-white overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500"
              >
                {/* Image */}
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={exp.image}
                    alt={exp.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 text-xs uppercase tracking-wider">
                    {exp.duration}
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 text-xs uppercase tracking-wider">
                    {exp.level}
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <p className="text-stone-400 text-xs uppercase tracking-widest mb-2">
                    {exp.subtitle}
                  </p>
                  <h2 className="font-display text-2xl text-stone-800 mb-2">
                    {exp.title}
                  </h2>
                  <p className="text-stone-500 text-sm italic mb-4">
                    "{exp.tagline}"
                  </p>
                  <p className="text-stone-600 mb-6 leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-2 mb-6">
                    {exp.highlights.slice(0, 3).map((highlight) => (
                      <div
                        key={highlight}
                        className="flex items-center gap-2 text-sm text-stone-500"
                      >
                        <Check size={14} className="text-stone-400" />
                        {highlight}
                      </div>
                    ))}
                    {exp.highlights.length > 3 && (
                      <p className="text-sm text-stone-400">
                        +{exp.highlights.length - 3} more features
                      </p>
                    )}
                  </div>

                  {/* Meta & CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                    <div className="flex items-center gap-4">
                      <span className="text-2xl font-display text-stone-800">
                        {exp.price}
                      </span>
                      <div className="flex items-center gap-1 text-amber-500">
                        <Star size={14} fill="currentColor" />
                        <span className="text-sm text-stone-600">
                          {exp.rating}
                        </span>
                      </div>
                    </div>
                    <Link
                      href="/booking"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-stone-800 text-white font-medium text-sm hover:bg-stone-700 transition-all duration-300"
                    >
                      Book Now
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-stone-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl mb-6">
            Need a Custom Retreat?
          </h2>
          <p className="text-stone-300 mb-8 max-w-2xl mx-auto">
            Our wellness consultants can create a personalized program tailored
            to your specific goals and preferences.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-stone-900 font-medium hover:bg-stone-100 transition-all duration-300"
          >
            Discuss Your Journey
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
