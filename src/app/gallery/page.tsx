"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function GalleryPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryImages = [
    {
      src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&q=80",
      alt: "Meditation Garden",
      category: "Gardens",
    },
    {
      src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80",
      alt: "Spa Treatment Room",
      category: "Spa",
    },
    {
      src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80",
      alt: "Wellness Suite",
      category: "Accommodations",
    },
    {
      src: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&q=80",
      alt: "Yoga Pavilion",
      category: "Wellness",
    },
    {
      src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
      alt: "Kaiseiki Restaurant",
      category: "Dining",
    },
    {
      src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80",
      alt: "Zen Villa Exterior",
      category: "Accommodations",
    },
    {
      src: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=1200&q=80",
      alt: "Sound Healing Session",
      category: "Wellness",
    },
    {
      src: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&q=80",
      alt: "Sanctuary Suite",
      category: "Accommodations",
    },
    {
      src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&q=80",
      alt: "The Teahouse",
      category: "Dining",
    },
    {
      src: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?w=1200&q=80",
      alt: "Zen Garden Path",
      category: "Gardens",
    },
    {
      src: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&q=80",
      alt: "Yoga Class",
      category: "Wellness",
    },
    {
      src: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=1200&q=80",
      alt: "Farm Table Dining",
      category: "Dining",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gallery-item",
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.05,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".gallery-grid",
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
                "url(https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80)",
            }}
          />
          <div className="absolute inset-0 bg-stone-900/50" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-white/80 text-sm uppercase tracking-[0.3em] mb-6">
            Gallery
          </p>
          <h1 className="font-display text-4xl md:text-5xl text-white mb-8 leading-tight">
            A Visual <span className="italic font-serif">Journey</span>
          </h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
            Explore the beauty of Zenith Sanctuary through our gallery of
            spaces, treatments, and moments of tranquility.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="gallery-grid section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="gallery-item relative aspect-square overflow-hidden cursor-pointer group"
                onClick={() => setSelectedImage(index)}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
                <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white text-sm font-medium">{image.alt}</p>
                  <p className="text-white/70 text-xs uppercase tracking-wider">
                    {image.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 p-2 text-white hover:text-white/70 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>
          <div className="max-w-5xl w-full">
            <Image
              src={galleryImages[selectedImage].src}
              alt={galleryImages[selectedImage].alt}
              width={1200}
              height={800}
              className="w-full h-auto max-h-[80vh] object-contain"
            />
            <p className="text-white text-center mt-4">
              {galleryImages[selectedImage].alt}
            </p>
          </div>
        </div>
      )}

      {/* CTA */}
      <section className="py-20 bg-stone-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl mb-6">
            Experience It in Person
          </h2>
          <p className="text-stone-300 mb-8 max-w-2xl mx-auto">
            Book your stay and discover the sanctuary for yourself.
          </p>
          <a
            href="/booking"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-stone-900 font-medium hover:bg-stone-100 transition-all duration-300"
          >
            Reserve Your Stay
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
