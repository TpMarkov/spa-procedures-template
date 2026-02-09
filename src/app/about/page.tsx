"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, Award, Users, Heart, Leaf, Star } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  const stats = [
    { value: "15+", label: "Years of Excellence" },
    { value: "50K+", label: "Guests Welcomed" },
    { value: "200+", label: "Wellness Programs" },
    { value: "35", label: "Expert Practitioners" },
  ];

  const values = [
    {
      icon: Heart,
      title: "Compassionate Care",
      description:
        "Every interaction is guided by genuine care for each guest's wellbeing and journey.",
    },
    {
      icon: Leaf,
      title: "Sustainability",
      description:
        "We honor the earth through sustainable practices in all we do, from sourcing to operations.",
    },
    {
      icon: Award,
      title: "Excellence",
      description:
        "We pursue excellence in every detail, from our treatments to our accommodations.",
    },
  ];

  const team = [
    {
      name: "Dr. Yuki Tanaka",
      role: "Founder & Wellness Director",
      image:
        "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&q=80",
      bio: "20+ years in holistic medicine and mindfulness practice.",
    },
    {
      name: "Isabella Romano",
      role: "Executive Spa Director",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
      bio: "Former spa director at leading luxury resorts worldwide.",
    },
    {
      name: "Michael Chen",
      role: "Head of Culinary",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
      bio: "Michelin-trained chef specializing in wellness cuisine.",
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
        ".stat-item",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".stats-grid",
            start: "top 75%",
          },
        },
      );

      gsap.fromTo(
        ".value-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          scrollTrigger: {
            trigger: ".values-section",
            start: "top 70%",
          },
        },
      );

      gsap.fromTo(
        ".team-card",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          scrollTrigger: {
            trigger: ".team-section",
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
                "url(https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?w=1920&q=80)",
            }}
          />
          <div className="absolute inset-0 bg-stone-900/50" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="page-hero-text text-white/80 text-sm uppercase tracking-[0.3em] mb-6">
            Our Story
          </p>
          <h1 className="page-hero-text font-display text-4xl md:text-5xl lg:text-6xl text-white mb-8 leading-tight">
            A Legacy of <span className="italic font-serif">Healing</span> &
            Hope
          </h1>
          <p className="page-hero-text text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
            Founded in 2009, Zenith Sanctuary emerged from a simple yet profound
            vision: to create a space where modern luxury meets ancient wisdom,
            where healing becomes possible.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-stone-500 text-sm uppercase tracking-[0.2em] mb-4">
                Our Philosophy
              </p>
              <h2 className="section-title" id="philosophy">
                Where East Meets <span className="italic font-serif">West</span>
              </h2>
              <p className="text-stone-600 mb-6 leading-relaxed">
                Zenith Sanctuary was born from founder Dr. Yuki Tanaka's deeply
                personal healing journey. After experiencing burnout in her
                demanding medical career, Dr. Tanaka traveled to remote
                monasteries across Asia, learning from masters of meditation,
                Traditional Chinese Medicine, and holistic healing arts.
              </p>
              <p className="text-stone-600 mb-8 leading-relaxed">
                She returned with a mission: to create a sanctuary that would
                integrate the best of Eastern wisdom with Western luxury,
                providing a comprehensive approach to wellness that honors both
                ancient traditions and modern needs.
              </p>
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 px-8 py-4 bg-stone-800 text-white font-medium hover:bg-stone-700 transition-all duration-300"
              >
                Experience Our Philosophy
                <ArrowRight size={18} />
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-sm overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1591343395082-e120087004b4?w=800&q=80"
                  alt="Zenith Sanctuary Founder"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white p-6 shadow-xl max-w-xs hidden lg:block">
                <p className="font-display text-4xl font-light text-stone-800 mb-2">
                  2009
                </p>
                <p className="text-sm text-stone-500 uppercase tracking-wider">
                  Year Founded
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="stats-grid grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-item text-center">
                <p className="font-display text-4xl md:text-5xl text-stone-800 mb-2">
                  {stat.value}
                </p>
                <p className="text-stone-500 text-sm uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="values-section section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-stone-500 text-sm uppercase tracking-[0.2em] mb-4">
              Our Values
            </p>
            <h2 className="section-title">
              Principles That Guide{" "}
              <span className="italic font-serif">Everything</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="value-card text-center p-8 bg-stone-50"
              >
                <div className="w-16 h-16 rounded-full bg-stone-200 flex items-center justify-center mx-auto mb-6">
                  <value.icon size={28} className="text-stone-600" />
                </div>
                <h3 className="font-display text-xl text-stone-800 mb-4">
                  {value.title}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="team-section section-padding bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16" id="team">
            <p className="text-stone-500 text-sm uppercase tracking-[0.2em] mb-4">
              Our Team
            </p>
            <h2 className="section-title">
              Guardians of Your{" "}
              <span className="italic font-serif">Wellbeing</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member) => (
              <div
                key={member.name}
                className="team-card bg-white overflow-hidden"
              >
                <div className="aspect-[4/5] relative overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="text-stone-400 text-xs uppercase tracking-wider mb-1">
                    {member.role}
                  </p>
                  <h3 className="font-display text-xl text-stone-800 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-stone-600 text-sm">{member.bio}</p>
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
            Ready to Meet Our Team?
          </h2>
          <p className="text-stone-300 mb-8 max-w-2xl mx-auto">
            Our practitioners are ready to guide you on your wellness journey.
            Schedule a consultation or book your stay today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-stone-900 font-medium hover:bg-stone-100 transition-all duration-300"
            >
              Book Your Stay
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-transparent text-white font-medium border border-white/40 hover:bg-white/10 transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
