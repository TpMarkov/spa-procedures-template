"use client";

import { useEffect, useRef } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ContactPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-item",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".contact-grid",
            start: "top 70%",
          },
        },
      );

      gsap.fromTo(
        ".contact-form",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: ".contact-form-section",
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
                "url(https://images.unsplash.com/photo-1529154036614-a60975f5c760?w=1920&q=80)",
            }}
          />
          <div className="absolute inset-0 bg-stone-900/50" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-white/80 text-sm uppercase tracking-[0.3em] mb-6">
            Contact Us
          </p>
          <h1 className="font-display text-4xl md:text-5xl text-white mb-8 leading-tight">
            We're Here to <span className="italic font-serif">Help</span>
          </h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
            Whether you have questions about your stay, want to plan a special
            event, or need guidance on your wellness journey, our team is ready
            to assist you.
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="contact-grid grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="contact-item flex flex-col items-center text-center p-6 bg-stone-50">
              <div className="w-14 h-14 rounded-full bg-stone-200 flex items-center justify-center mb-4">
                <Phone size={24} className="text-stone-600" />
              </div>
              <h3 className="font-display text-lg text-stone-800 mb-2">
                Phone
              </h3>
              <p className="text-stone-600 text-sm">+1 (800) ZENITH-1</p>
              <p className="text-stone-500 text-xs mt-1">Toll Free</p>
            </div>
            <div className="contact-item flex flex-col items-center text-center p-6 bg-stone-50">
              <div className="w-14 h-14 rounded-full bg-stone-200 flex items-center justify-center mb-4">
                <Mail size={24} className="text-stone-600" />
              </div>
              <h3 className="font-display text-lg text-stone-800 mb-2">
                Email
              </h3>
              <p className="text-stone-600 text-sm">
                reservations@zenithsancutary.com
              </p>
              <p className="text-stone-500 text-xs mt-1">We reply within 24h</p>
            </div>
            <div className="contact-item flex flex-col items-center text-center p-6 bg-stone-50">
              <div className="w-14 h-14 rounded-full bg-stone-200 flex items-center justify-center mb-4">
                <MapPin size={24} className="text-stone-600" />
              </div>
              <h3 className="font-display text-lg text-stone-800 mb-2">
                Location
              </h3>
              <p className="text-stone-600 text-sm">1 Zenith Mountain Road</p>
              <p className="text-stone-500 text-xs mt-1">
                Serenity Valley, CA 95432
              </p>
            </div>
            <div className="contact-item flex flex-col items-center text-center p-6 bg-stone-50">
              <div className="w-14 h-14 rounded-full bg-stone-200 flex items-center justify-center mb-4">
                <Clock size={24} className="text-stone-600" />
              </div>
              <h3 className="font-display text-lg text-stone-800 mb-2">
                Hours
              </h3>
              <p className="text-stone-600 text-sm">Front Desk: 24/7</p>
              <p className="text-stone-500 text-xs mt-1">Spa: 7AM - 10PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="contact-form-section section-padding bg-stone-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-stone-500 text-sm uppercase tracking-[0.2em] mb-4">
              Get in Touch
            </p>
            <h2 className="section-title">
              Send Us a <span className="italic font-serif">Message</span>
            </h2>
          </div>
          <form className="contact-form bg-white p-8 md:p-12 shadow-xl">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm text-stone-600 mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-stone-200 focus:border-stone-400 focus:outline-none transition-colors"
                  placeholder="Your first name"
                />
              </div>
              <div>
                <label className="block text-sm text-stone-600 mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-stone-200 focus:border-stone-400 focus:outline-none transition-colors"
                  placeholder="Your last name"
                />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm text-stone-600 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-stone-200 focus:border-stone-400 focus:outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm text-stone-600 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 border border-stone-200 focus:border-stone-400 focus:outline-none transition-colors"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
            </div>
            <div className="mb-6">
              <label className="block text-sm text-stone-600 mb-2">
                How can we help? *
              </label>
              <select className="w-full px-4 py-3 border border-stone-200 focus:border-stone-400 focus:outline-none transition-colors">
                <option>General Inquiry</option>
                <option>Reservations</option>
                <option>Corporate Events</option>
                <option>Wedding inquiries</option>
                <option>Wellness Programs</option>
                <option>Other</option>
              </select>
            </div>
            <div className="mb-8">
              <label className="block text-sm text-stone-600 mb-2">
                Your Message
              </label>
              <textarea
                rows={4}
                className="w-full px-4 py-3 border border-stone-200 focus:border-stone-400 focus:outline-none transition-colors resize-none"
                placeholder="Tell us more about your inquiry..."
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-stone-800 text-white font-medium hover:bg-stone-700 transition-all duration-300 w-full md:w-auto"
            >
              Send Message
              <Send size={18} />
            </button>
          </form>
        </div>
      </section>

      {/* Map */}
      <section className="h-96 bg-stone-200 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-stone-500">Map Integration Ready</p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
