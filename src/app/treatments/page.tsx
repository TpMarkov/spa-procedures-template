"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  Clock,
  Calendar,
  Star,
  Sparkles,
  Sun,
  Heart,
  Moon,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function TreatmentsPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  const treatments = [
    {
      id: "spa",
      title: "Signature Spa Treatments",
      subtitle: "Ancient Techniques, Modern Science",
      description:
        "Our award-winning therapies combine traditional Eastern techniques with Western science to create transformative experiences.",
      image:
        "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80",
      items: [
        {
          name: "Zenith Deep Tissue Massage",
          duration: "90 min",
          price: "$220",
          description:
            "Our signature massage combining Swedish techniques with Thai stretching.",
        },
        {
          name: "Hot Stone Therapy",
          duration: "75 min",
          price: "$180",
          description:
            "Heated volcanic stones melt tension and promote deep relaxation.",
        },
        {
          name: "Lymphatic Detox",
          duration: "60 min",
          price: "$160",
          description:
            "Gentle drainage techniques to reduce bloating and boost immunity.",
        },
        {
          name: "Ayurvedic Abhyanga",
          duration: "90 min",
          price: "$200",
          description:
            "Traditional oil massage with warm, medicated herbal oils.",
        },
      ],
    },
    {
      id: "meditation",
      title: "Meditation Programs",
      subtitle: "Journey Inward",
      description:
        "Guided sessions ranging from beginner mindfulness to advanced transcendental practices, led by experienced monks and teachers.",
      image:
        "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&q=80",
      items: [
        {
          name: "Morning Mindfulness",
          duration: "45 min",
          price: "$60",
          description: "Start your day with guided awareness practices.",
        },
        {
          name: "Silent Sitting",
          duration: "60 min",
          price: "$50",
          description:
            "Unguided meditation in our specially designed silence room.",
        },
        {
          name: "Walking Meditation",
          duration: "60 min",
          price: "$60",
          description: "Mindful movement through our sacred gardens.",
        },
        {
          name: "Transcendental Practice",
          duration: "30 min",
          price: "$80",
          description: "Advanced meditation for experienced practitioners.",
        },
      ],
    },
    {
      id: "yoga",
      title: "Yoga & Movement",
      subtitle: "Body-Mind Harmony",
      description:
        "Daily classes from sunrise flow to sunset restorative sessions, suitable for all levels and led by certified instructors.",
      image:
        "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&q=80",
      items: [
        {
          name: "Sunrise Flow",
          duration: "60 min",
          price: "$45",
          description: "Energizing practice to greet the morning sun.",
        },
        {
          name: "Restorative Yoga",
          duration: "75 min",
          price: "$55",
          description: "Gentle poses supported by props for deep release.",
        },
        {
          name: "Power Vinyasa",
          duration: "75 min",
          price: "$55",
          description: "Dynamic flow for strength and stamina.",
        },
        {
          name: "Private Session",
          duration: "60 min",
          price: "$120",
          description: "One-on-one practice tailored to your needs.",
        },
      ],
    },
    {
      id: "holistic",
      title: "Holistic Therapies",
      subtitle: "Energy & Balance",
      description:
        "Ancient healing modalities including acupuncture, sound healing, and energy work to restore balance to your entire being.",
      image:
        "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=1200&q=80",
      items: [
        {
          name: "Sound Healing",
          duration: "60 min",
          price: "$100",
          description: "Tibetan bowls and gongs for deep vibrational healing.",
        },
        {
          name: "Acupuncture",
          duration: "60 min",
          price: "$150",
          description:
            "Traditional Chinese medicine for pain relief and balance.",
        },
        {
          name: "Reiki Energy Healing",
          duration: "60 min",
          price: "$120",
          description:
            "Universal life force energy for spiritual and emotional healing.",
        },
        {
          name: "Craniosacral Therapy",
          duration: "60 min",
          price: "$140",
          description:
            "Gentle touch to release tension in the central nervous system.",
        },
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
        ".treatment-section",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: ".treatment-grid",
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
                "url(https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=1920&q=80)",
            }}
          />
          <div className="absolute inset-0 bg-stone-900/50" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="page-hero-text text-white/80 text-sm uppercase tracking-[0.3em] mb-6">
            Wellness Programs
          </p>
          <h1 className="page-hero-text font-display text-4xl md:text-5xl lg:text-6xl text-white mb-8 leading-tight">
            Treatments for{" "}
            <span className="italic font-serif">Complete Restoration</span>
          </h1>
          <p className="page-hero-text text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
            Our comprehensive wellness programs are designed by world-renowned
            practitioners to help you achieve lasting transformation.
          </p>
        </div>
      </section>

      {/* Treatments Grid */}
      <section className="treatment-grid section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {treatments.map((treatment, index) => (
            <div
              key={treatment.id}
              id={treatment.id}
              className={`treatment-section grid lg:grid-cols-2 gap-12 items-start ${
                index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
              }`}
            >
              {/* Content */}
              <div className="space-y-6">
                <p className="text-stone-400 text-sm uppercase tracking-widest">
                  {treatment.subtitle}
                </p>
                <h2 className="font-display text-3xl md:text-4xl text-stone-800">
                  {treatment.title}
                </h2>
                <p className="text-stone-600 text-lg leading-relaxed">
                  {treatment.description}
                </p>

                {/* Items */}
                <div className="space-y-4 pt-6">
                  {treatment.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex flex-wrap lg:flex-nowrap items-start lg:items-center justify-between gap-4 p-4 bg-stone-50"
                    >
                      <div>
                        <h3 className="font-medium text-stone-800">
                          {item.name}
                        </h3>
                        <p className="text-sm text-stone-500">
                          {item.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-stone-500">{item.duration}</span>
                        <span className="font-medium text-stone-800">
                          {item.price}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4">
                  <Link
                    href="/booking"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-stone-800 text-white font-medium hover:bg-stone-700 transition-all duration-300"
                  >
                    Book Treatment
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>

              {/* Image */}
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden lg:sticky lg:top-24">
                <Image
                  src={treatment.image}
                  alt={treatment.title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-stone-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl mb-6">
            Begin Your Transformation
          </h2>
          <p className="text-stone-300 mb-8 max-w-2xl mx-auto">
            Our wellness consultants are ready to create a personalized program
            tailored to your specific needs and goals.
          </p>
          <Link
            href="/booking"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-stone-900 font-medium hover:bg-stone-100 transition-all duration-300"
          >
            Schedule Consultation
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
