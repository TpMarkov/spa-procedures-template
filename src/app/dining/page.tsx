"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, Clock, MapPin, Leaf, Sun, Moon } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function DiningPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  const venues = [
    {
      name: "Kaiseiki",
      type: "Fine Dining",
      description:
        "Our signature restaurant serving traditional Japanese kaiseki cuisine with a modern interpretation. Each course is a work of art, celebrating seasonal ingredients and culinary artistry.",
      image:
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
      hours: "Dinner: 6PM - 10PM",
      dressCode: "Smart Casual",
      features: ["Omakase Counter", "Sake Pairing", "Private Dining"],
    },
    {
      name: "The Teahouse",
      type: "Wellness Café",
      description:
        "A serene space for therapeutic teas, light healthy bites, and our famous longevity elixirs. Perfect for post-treatment relaxation or a peaceful afternoon retreat.",
      image:
        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&q=80",
      hours: "Daily: 7AM - 8PM",
      dressCode: "Casual",
      features: ["Tea Ceremonies", "Herbal Consultations", "Meditation Nook"],
    },
    {
      name: "Farm Table",
      type: "Organic Dining",
      description:
        "Experience farm-to-table dining with ingredients harvested daily from our own organic gardens. A communal experience celebrating the bounty of each season.",
      image:
        "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=1200&q=80",
      hours: "Lunch: 12PM - 3PM",
      dressCode: "Casual Elegant",
      features: ["Garden Views", "Communal Table", "Harvest-to-Table"],
    },
  ];

  const philosophy = [
    {
      title: "Seasonal & Local",
      description:
        "We work with local farmers and foragers to bring you the freshest ingredients, celebrating each season's unique offerings.",
      icon: Sun,
    },
    {
      title: "Wellness-Forward",
      description:
        "Every dish is crafted to support your wellness journey, with options for dietary restrictions and therapeutic benefits.",
      icon: Leaf,
    },
    {
      title: "Mindful Eating",
      description:
        "We encourage conscious, present eating as part of the wellness experience, turning meals into meditative practices.",
      icon: Moon,
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".page-hero-text",
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.2 },
      );

      gsap.fromTo(
        ".venue-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          scrollTrigger: {
            trigger: ".venues-grid",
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
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80)",
            }}
          />
          <div className="absolute inset-0 bg-stone-900/50" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="page-hero-text text-white/80 text-sm uppercase tracking-[0.3em] mb-6">
            Culinary Excellence
          </p>
          <h1 className="page-hero-text font-display text-4xl md:text-5xl lg:text-6xl text-white mb-8 leading-tight">
            <span className="italic font-serif">Nourish</span> Body & Soul
          </h1>
          <p className="page-hero-text text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
            Every meal at Zenith Sanctuary is crafted to support your wellness
            journey, using ingredients grown in our own organic gardens.
          </p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section-padding bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-stone-500 text-sm uppercase tracking-[0.2em] mb-4">
              Our Philosophy
            </p>
            <h2 className="section-title">
              Food as <span className="italic font-serif">Medicine</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {philosophy.map((item) => (
              <div key={item.title} className="text-center p-8 bg-white">
                <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center mx-auto mb-6">
                  <item.icon size={28} className="text-stone-600" />
                </div>
                <h3 className="font-display text-xl text-stone-800 mb-4">
                  {item.title}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Venues */}
      <section className="venues-grid section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {venues.map((venue, index) => (
            <div
              key={venue.name}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
              }`}
            >
              {/* Image */}
              <div className="relative aspect-[16/10] rounded-sm overflow-hidden">
                <Image
                  src={venue.image}
                  alt={venue.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="space-y-6">
                <p className="text-stone-400 text-sm uppercase tracking-widest">
                  {venue.type}
                </p>
                <h2 className="font-display text-3xl md:text-4xl text-stone-800">
                  {venue.name}
                </h2>
                <p className="text-stone-600 text-lg leading-relaxed">
                  {venue.description}
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-stone-500">
                  <div className="flex items-center gap-2">
                    <Clock size={16} />
                    {venue.hours}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    {venue.dressCode}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {venue.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 bg-stone-100 text-stone-600 text-xs uppercase tracking-wider"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="pt-4">
                  <Link
                    href="/booking"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-stone-800 text-white font-medium hover:bg-stone-700 transition-all duration-300"
                  >
                    Reserve a Table
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-stone-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl mb-6">
            Taste the Difference
          </h2>
          <p className="text-stone-300 mb-8 max-w-2xl mx-auto">
            Whether you're seeking an exquisite fine dining experience or a
            peaceful tea ceremony, our culinary team awaits.
          </p>
          <Link
            href="/booking"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-stone-900 font-medium hover:bg-stone-100 transition-all duration-300"
          >
            Make a Reservation
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
