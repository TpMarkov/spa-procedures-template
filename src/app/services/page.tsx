"use client";

import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Sprout,
  Trees,
  Droplets,
  ClipboardList,
  Truck,
  Sparkles,
  ArrowRight,
  CheckCircle,
  Phone,
  Mail,
} from "lucide-react";

const ServicesPage = () => {
  const services = [
    {
      id: "landscape",
      icon: Sprout,
      title: "Landscape Design",
      description:
        "Custom landscape design services tailored to your vision and space requirements. Our expert designers create beautiful, functional outdoor spaces that complement your property.",
      features: [
        "3D Design Visualization",
        "Plant Selection",
        "Hardscaping Plans",
        "Lighting Design",
      ],
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
      price: "From ₽2,500",
    },
    {
      id: "installation",
      icon: Trees,
      title: "Garden Installation",
      description:
        "Professional installation of plants, hardscaping, and outdoor features. We transform your garden design into reality with precision and care.",
      features: [
        "Complete Installation",
        "Material Sourcing",
        "Quality Assurance",
        "Final Walkthrough",
      ],
      image:
        "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
      price: "From ₽5,000",
    },
    {
      id: "irrigation",
      icon: Droplets,
      title: "Irrigation Systems",
      description:
        "Smart irrigation solutions for efficient water usage and healthy plants. Save water and keep your garden thriving with automated systems.",
      features: [
        "Drip Irrigation",
        "Sprinkler Systems",
        "Smart Controllers",
        "Winterization",
      ],
      image:
        "https://images.unsplash.com/photo-1425913397330-cf8af2ff40a1?w=800&q=80",
      price: "From ₽3,000",
    },
    {
      id: "maintenance",
      icon: ClipboardList,
      title: "Garden Maintenance",
      description:
        "Regular maintenance services to keep your garden thriving year-round. From pruning to pest control, we handle it all.",
      features: [
        "Weekly Visits",
        "Pruning & Trimming",
        "Pest Control",
        "Fertilization",
      ],
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
      price: "From ₽500/month",
    },
    {
      id: "delivery",
      icon: Truck,
      title: "Plant Delivery",
      description:
        "Fast and safe delivery of plants to your doorstep anywhere in Bulgaria. We ensure your plants arrive in perfect condition.",
      features: [
        "Same Day Delivery",
        "Secure Packaging",
        "Delivery Tracking",
        "Setup Instructions",
      ],
      image:
        "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
      price: "From ₽100",
    },
    {
      id: "consultation",
      icon: Sparkles,
      title: "Consultation",
      description:
        "Expert advice on plant selection, care, and garden optimization. Get professional guidance for your green projects.",
      features: [
        "Site Assessment",
        "Plant Recommendations",
        "Care Instructions",
        "Problem Diagnosis",
      ],
      image:
        "https://images.unsplash.com/photo-1425913397330-cf8af2ff40a1?w=800&q-80",
      price: "From ₽300",
    },
  ];

  const process = [
    {
      step: 1,
      title: "Contact Us",
      description:
        "Reach out to discuss your project needs and schedule a consultation.",
    },
    {
      step: 2,
      title: "Site Visit",
      description:
        "We visit your location to assess the space and understand your requirements.",
    },
    {
      step: 3,
      title: "Proposal",
      description:
        "Receive a detailed proposal with design options and pricing.",
    },
    {
      step: 4,
      title: "Execution",
      description:
        "Our team brings your vision to life with professional installation.",
    },
  ];

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-[50vh] flex items-center justify-center">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1920&q=80)",
            }}
          >
            <div className="absolute inset-0 bg-gray-900/70" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
            >
              Our <span className="text-primary-400">Services</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-gray-200 max-w-2xl mx-auto"
            >
              Complete garden solutions from design to maintenance
            </motion.p>
          </div>
        </section>

        {/* Services Section */}
        <section className="section-padding bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-2 bg-primary-100 rounded-full px-4 py-2 mb-4">
                <Sprout size={18} className="text-primary-600" />
                <span className="text-primary-700 text-sm font-medium">
                  What We Offer
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Comprehensive{" "}
                <span className="text-primary-600">Garden Services</span>
              </h2>
            </motion.div>

            <div className="space-y-12">
              {services.map((service, index) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  id={service.id}
                  className={`flex flex-col lg:flex-row gap-8 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
                >
                  <div className="lg:w-1/2">
                    <div className="relative rounded-2xl overflow-hidden shadow-xl">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-80 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <div className="absolute bottom-4 left-4">
                        <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                          <service.icon size={24} className="text-white" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="lg:w-1/2">
                    <div className="inline-flex items-center gap-2 bg-primary-100 rounded-full px-3 py-1 mb-3">
                      <service.icon size={16} className="text-primary-600" />
                      <span className="text-primary-700 text-sm font-medium">
                        {service.title}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2">
                          <CheckCircle
                            size={18}
                            className="text-primary-500 flex-shrink-0"
                          />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-primary-600">
                        {service.price}
                      </span>
                      <a
                        href="/contact"
                        className="btn-primary inline-flex items-center"
                      >
                        Get Quote
                        <ArrowRight size={18} className="ml-2" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="section-padding bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                How We <span className="text-primary-600">Work</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our simple and effective process ensures a smooth experience
                from start to finish.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {process.map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-primary-600 text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-primary-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Start Your Project?
              </h2>
              <p className="text-primary-200 text-lg mb-8 max-w-2xl mx-auto">
                Contact us today for a free consultation and let's bring your
                garden vision to life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center px-6 py-3 bg-white text-primary-600 font-medium rounded-lg hover:bg-gray-100 transition-colors"
                >
                  Get Free Consultation
                  <ArrowRight size={18} className="ml-2" />
                </a>
                <a
                  href="tel:+35921234567"
                  className="inline-flex items-center justify-center px-6 py-3 bg-primary-700 text-white font-medium rounded-lg hover:bg-primary-800 transition-colors"
                >
                  <Phone size={18} className="mr-2" />
                  +359 2 123 4567
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default ServicesPage;
