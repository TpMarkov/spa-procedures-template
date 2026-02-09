"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Calendar, Users, ArrowRight, Check } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function BookingPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  const roomTypes = [
    { name: "Wellness Room", price: 450, description: "45 sqm, Garden View" },
    {
      name: "Sanctuary Suite",
      price: 850,
      description: "75 sqm, Mountain View",
    },
    { name: "Zen Villa", price: 2200, description: "150 sqm, Private Pool" },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".booking-hero",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1 },
      );

      gsap.fromTo(
        ".booking-form",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: ".booking-form-section",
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
      <section className="booking-hero relative min-h-[40vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1920&q=80)",
            }}
          />
          <div className="absolute inset-0 bg-stone-900/50" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-white/80 text-sm uppercase tracking-[0.3em] mb-6">
            Reservations
          </p>
          <h1 className="font-display text-4xl md:text-5xl text-white mb-8 leading-tight">
            Begin Your{" "}
            <span className="italic font-serif">Wellness Journey</span>
          </h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
            Book your stay at Zenith Sanctuary and experience the ultimate
            destination for restoration and renewal.
          </p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="booking-form-section section-padding bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <form className="booking-form bg-white p-8 shadow-xl">
                <h2 className="font-display text-2xl text-stone-800 mb-6">
                  Your Stay Details
                </h2>

                {/* Dates */}
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm text-stone-600 mb-2">
                      Check-In *
                    </label>
                    <div className="relative">
                      <Calendar
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
                      />
                      <input
                        type="date"
                        className="w-full pl-12 pr-4 py-3 border border-stone-200 focus:border-stone-400 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-stone-600 mb-2">
                      Check-Out *
                    </label>
                    <div className="relative">
                      <Calendar
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
                      />
                      <input
                        type="date"
                        className="w-full pl-12 pr-4 py-3 border border-stone-200 focus:border-stone-400 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Guests */}
                <div className="mb-6">
                  <label className="block text-sm text-stone-600 mb-2">
                    Number of Guests *
                  </label>
                  <div className="relative">
                    <Users
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
                    />
                    <select className="w-full pl-12 pr-4 py-3 border border-stone-200 focus:border-stone-400 focus:outline-none transition-colors appearance-none">
                      <option>1 Guest</option>
                      <option>2 Guests</option>
                      <option>3 Guests</option>
                      <option>4 Guests</option>
                    </select>
                  </div>
                </div>

                {/* Room Type */}
                <div className="mb-6">
                  <label className="block text-sm text-stone-600 mb-3">
                    Accommodation Type
                  </label>
                  <div className="space-y-3">
                    {roomTypes.map((room, index) => (
                      <label
                        key={room.name}
                        className="flex items-center justify-between p-4 border border-stone-200 cursor-pointer hover:border-stone-400 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="roomType"
                            defaultChecked={index === 0}
                            className="w-4 h-4 text-stone-800 focus:ring-stone-400"
                          />
                          <div>
                            <p className="font-medium text-stone-800">
                              {room.name}
                            </p>
                            <p className="text-sm text-stone-500">
                              {room.description}
                            </p>
                          </div>
                        </div>
                        <span className="font-medium text-stone-800">
                          ${room.price}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Personal Details */}
                <h3 className="font-display text-xl text-stone-800 mb-4 pt-4 border-t">
                  Your Details
                </h3>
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

                {/* Special Requests */}
                <div className="mb-8">
                  <label className="block text-sm text-stone-600 mb-2">
                    Special Requests
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-4 py-3 border border-stone-200 focus:border-stone-400 focus:outline-none transition-colors resize-none"
                    placeholder="Any dietary requirements, accessibility needs, or special occasions..."
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-stone-800 text-white font-medium hover:bg-stone-700 transition-all duration-300 w-full md:w-auto"
                >
                  Continue to Confirmation
                  <ArrowRight size={18} />
                </button>
              </form>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-stone-50 p-6 sticky top-24">
                <h3 className="font-display text-xl text-stone-800 mb-4">
                  Your Stay Summary
                </h3>
                <div className="space-y-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-stone-500">Check-In</span>
                    <span className="font-medium text-stone-800">
                      Select date
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Check-Out</span>
                    <span className="font-medium text-stone-800">
                      Select date
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Guests</span>
                    <span className="font-medium text-stone-800">2</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Room Type</span>
                    <span className="font-medium text-stone-800">
                      Wellness Room
                    </span>
                  </div>
                  <hr className="border-stone-200" />
                  <div className="flex justify-between">
                    <span className="text-stone-500">Nights</span>
                    <span className="font-medium text-stone-800">0</span>
                  </div>
                  <div className="flex justify-between text-lg">
                    <span className="text-stone-800">Estimated Total</span>
                    <span className="font-medium text-stone-800">$0</span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-stone-200">
                  <p className="text-xs text-stone-500 mb-4">
                    * Taxes and fees not included. A deposit may be required.
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-stone-600">
                      <Check size={14} className="text-green-600" />
                      Best Price Guarantee
                    </div>
                    <div className="flex items-center gap-2 text-sm text-stone-600">
                      <Check size={14} className="text-green-600" />
                      Free Cancellation (7 days)
                    </div>
                    <div className="flex items-center gap-2 text-sm text-stone-600">
                      <Check size={14} className="text-green-600" />
                      Wellness Package Included
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
