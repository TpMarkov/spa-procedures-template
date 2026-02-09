"use client";

import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, MapPin, Calendar } from "lucide-react";

const ProjectsPage = () => {
  const projects = [
    {
      id: 1,
      title: "Sofia Residence Garden",
      category: "Residential",
      location: "Sofia, Bulgaria",
      year: "2024",
      image:
        "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
      description:
        "Complete garden transformation for a private residence including landscape design, planting, and irrigation system installation.",
    },
    {
      id: 2,
      title: "Corporate Office Plaza",
      category: "Commercial",
      location: "Sofia, Bulgaria",
      year: "2024",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
      description:
        "Modern plaza design with native plants, seating areas, and automated irrigation for a leading tech company.",
    },
    {
      id: 3,
      title: "Villa Estate Landscape",
      category: "Residential",
      location: "Varna, Bulgaria",
      year: "2023",
      image:
        "https://images.unsplash.com/photo-1425913397330-cf8af2ff40a1?w=800&q=80",
      description:
        "Luxury estate landscape design featuring Mediterranean plants, swimming pool area, and outdoor kitchen.",
    },
    {
      id: 4,
      title: "Hotel Resort Gardens",
      category: "Hospitality",
      location: "Sunny Beach, Bulgaria",
      year: "2023",
      image:
        "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
      description:
        "Tropical garden design for beachfront hotel including palms, exotic plants, and landscape lighting.",
    },
    {
      id: 5,
      title: "Community Park",
      category: "Public Space",
      location: "Plovdiv, Bulgaria",
      year: "2023",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
      description:
        "Community park redesign with native plants, walking paths and picnic areas.",
    },
    {
      id: 6,
      title: "Restaurant Terrace",
      category: "Commercial",
      location: "Sofia, Bulgaria",
      year: "2022",
      image:
        "https://images.unsplash.com/photo-1425913397330-cf8af2ff40a1?w=800&q=80",
      description:
        "Rooftop terrace garden for upscale restaurant with herbs, decorative plants, and ambient lighting.",
    },
  ];

  const categories = [
    "All",
    "Residential",
    "Commercial",
    "Hospitality",
    "Public Space",
  ];

  return (
    <>
      <Header />
      <main>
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
              Our <span className="text-primary-400">Projects</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-gray-200 max-w-2xl mx-auto"
            >
              Explore our portfolio of completed projects across Bulgaria
            </motion.p>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap justify-center gap-4 mb-12"
            >
              {categories.map((category, index) => (
                <button
                  key={category}
                  className={`px-6 py-2 rounded-full font-medium transition-colors ${
                    index === 0
                      ? "bg-primary-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-primary-100"
                  }`}
                >
                  {category}
                </button>
              ))}
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group"
                >
                  <div className="relative rounded-2xl overflow-hidden shadow-lg mb-4">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute bottom-4 left-4 right-4 transform translate-y-full group-hover:translate-y-0 transition-transform">
                      <p className="text-white text-sm">
                        {project.description}
                      </p>
                    </div>
                    <span className="absolute top-4 left-4 bg-primary-600 text-white text-xs font-medium px-3 py-1 rounded">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="font-bold text-xl text-gray-900 mb-2">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <MapPin size={16} />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      <span>{project.year}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-primary-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              {[
                { value: "500+", label: "Projects Completed" },
                { value: "2000+", label: "Happy Clients" },
                { value: "15+", label: "Years Experience" },
                { value: "50+", label: "Team Members" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="text-4xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-primary-200">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Have a Project in Mind?
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
                Let us discuss your vision and create something beautiful
                together.
              </p>
              <a
                href="/contact"
                className="btn-primary inline-flex items-center"
              >
                Start Your Project
                <ArrowRight size={18} className="ml-2" />
              </a>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default ProjectsPage;
