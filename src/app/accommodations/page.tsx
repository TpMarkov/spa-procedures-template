"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  Check,
  Users,
  BedDouble,
  Maximize,
  Coffee,
  Wifi,
  Waves,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AccommodationsPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  const accommodations = [
    {
      id: "wellness-rooms",
      title: "Wellness Rooms",
      tagline: "Your Sanctuary Within",
      description:
        "Our entry-level accommodation designed for mindful rest. Each Wellness Room features a private meditation alcove, premium organic bedding, and stunning views of our sacred gardens.",
      price: "From $450",
      image:
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80",
      size: "45 sqm",
      occupancy: "2 Guests",
      amenities: [
        "Garden View",
        "Meditation Alcove",
        "Rain Shower",
        "Organic Toiletries",
      ],
    },
    {
      id: "suites",
      title: "Sanctuary Suites",
      tagline: "Expanded Serenity",
      description:
        "Spacious suites with separate living areas, private terrace with mountain views, en-suite wellness facilities including a deep soaking tub and infrared sauna.",
      price: "From $850",
      image:
        "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&q=80",
      size: "75 sqm",
      occupancy: "2 Guests",
      amenities: [
        "Private Terrace",
        "Soaking Tub",
        "Living Area",
        "Mountain View",
      ],
    },
    {
      id: "villas",
      title: "Zen Villas",
      tagline: "Ultimate Private Luxury",
      description:
        "Our most exclusive accommodation. Private villas with personal infinity pools, dedicated butler service, and complete privacy. Includes a private meditation garden.",
      price: "From $2,200",
      image:
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80",
      size: "150 sqm",
      occupancy: "4 Guests",
      amenities: [
        "Private Pool",
        "Butler Service",
        "Meditation Garden",
        "Full Kitchen",
      ],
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
        ".room-card",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: ".rooms-grid",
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
                "url(https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1920&q=80)",
            }}
          />
          <div className="absolute inset-0 bg-stone-900/50" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="page-hero-text text-white/80 text-sm uppercase tracking-[0.3em] mb-6">
            Accommodations
          </p>
          <h1 className="page-hero-text font-display text-4xl md:text-5xl lg:text-6xl text-white mb-8 leading-tight">
            Rooms Designed for{" "}
            <span className="italic font-serif">Deep Rest</span>
          </h1>
          <p className="page-hero-text text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
            Every accommodation at Zenith Sanctuary has been crafted as a
            sanctuary within the sanctuary, blending contemporary luxury with
            traditional Japanese aesthetics.
          </p>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="rooms-grid section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {accommodations.map((room, index) => (
            <div
              key={room.id}
              id={room.id}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
              }`}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
                <Image
                  src={room.image}
                  alt={room.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-6 left-6 bg-white/90 px-4 py-2 text-sm tracking-wide">
                  {room.price}
                </div>
              </div>

              {/* Content */}
              <div className="space-y-6">
                <p className="text-stone-400 text-sm uppercase tracking-widest">
                  {room.tagline}
                </p>
                <h2 className="font-display text-3xl md:text-4xl text-stone-800">
                  {room.title}
                </h2>
                <p className="text-stone-600 text-lg leading-relaxed">
                  {room.description}
                </p>

                {/* Details */}
                <div className="flex flex-wrap gap-6 text-sm text-stone-500">
                  <div className="flex items-center gap-2">
                    <Maximize size={16} />
                    {room.size}
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={16} />
                    {room.occupancy}
                  </div>
                </div>

                {/* Amenities */}
                <div className="grid grid-cols-2 gap-3">
                  {room.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-2 text-sm text-stone-600"
                    >
                      <Check size={14} className="text-stone-400" />
                      {amenity}
                    </div>
                  ))}
                </div>

                <div className="pt-4">
                  <Link
                    href="/booking"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-stone-800 text-white font-medium hover:bg-stone-700 transition-all duration-300"
                  >
                    Book This Room
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* In-Room Amenities */}
      <section className="section-padding bg-stone-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-stone-500 text-sm uppercase tracking-[0.2em] mb-4">
            All Accommodations Include
          </p>
          <h2 className="section-title mb-12">
            Thoughtful <span className="italic font-serif">Details</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center">
                <Wifi size={24} className="text-stone-600" />
              </div>
              <span className="text-sm text-stone-600">High-Speed WiFi</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center">
                <Coffee size={24} className="text-stone-600" />
              </div>
              <span className="text-sm text-stone-600">In-Room Tea Bar</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center">
                <Waves size={24} className="text-stone-600" />
              </div>
              <span className="text-sm text-stone-600">Sound Healing</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center">
                <BedDouble size={24} className="text-stone-600" />
              </div>
              <span className="text-sm text-stone-600">Organic Linens</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-stone-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl mb-6">
            Find Your Perfect Sanctuary
          </h2>
          <p className="text-stone-300 mb-8 max-w-2xl mx-auto">
            Our reservations team is here to help you choose the perfect
            accommodation for your wellness journey.
          </p>
          <Link
            href="/booking"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-stone-900 font-medium hover:bg-stone-100 transition-all duration-300"
          >
            Reserve Your Stay
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
