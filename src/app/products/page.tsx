"use client";

import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Leaf,
  Home,
  TreeDeciduous,
  Flower2,
  Package,
  Droplets,
  Filter,
  Search,
  Star,
  ShoppingCart,
  Heart,
} from "lucide-react";
import { useState } from "react";

const ProductsPage = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Products", icon: Leaf },
    { id: "indoor", name: "Indoor Plants", icon: Home },
    { id: "outdoor", name: "Outdoor Plants", icon: TreeDeciduous },
    { id: "seeds", name: "Seeds & Bulbs", icon: Flower2 },
    { id: "care", name: "Plant Care", icon: Package },
  ];

  const products = [
    {
      id: 1,
      name: "Monstera Deliciosa",
      category: "indoor",
      price: 450,
      image:
        "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400&q=80",
      rating: 5,
      reviews: 45,
    },
    {
      id: 2,
      name: "Ficus Lyrata",
      category: "indoor",
      price: 380,
      image:
        "https://images.unsplash.com/photo-1545241047-6083a3684587?w=400&q=80",
      rating: 5,
      reviews: 32,
    },
    {
      id: 3,
      name: "Snake Plant",
      category: "indoor",
      price: 280,
      image:
        "https://images.unsplash.com/photo-1598880940371-c756e02042cc?w=400&q=80",
      rating: 4,
      reviews: 28,
    },
    {
      id: 4,
      name: "Pothos Marble",
      category: "indoor",
      price: 180,
      image:
        "https://images.unsplash.com/photo-1596722950528-22e7a73c2226?w=400&q=80",
      rating: 5,
      reviews: 56,
    },
    {
      id: 5,
      name: "Olive Tree",
      category: "outdoor",
      price: 890,
      image:
        "https://images.unsplash.com/photo-1603912699214-92627f304eb6?w=400&q=80",
      rating: 5,
      reviews: 23,
    },
    {
      id: 6,
      name: "Lavender Plant",
      category: "outdoor",
      price: 120,
      image:
        "https://images.unsplash.com/photo-1499002238440-d264f8a5aa8d?w=400&q=80",
      rating: 5,
      reviews: 67,
    },
    {
      id: 7,
      name: "Rose Bush",
      category: "outdoor",
      price: 250,
      image:
        "https://images.unsplash.com/photo-1457530378978-8bac673b8062?w=400&q=80",
      rating: 4,
      reviews: 41,
    },
    {
      id: 8,
      name: "Juniper Tree",
      category: "outdoor",
      price: 650,
      image:
        "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80",
      rating: 4,
      reviews: 19,
    },
    {
      id: 9,
      name: "Sunflower Seeds",
      category: "seeds",
      price: 35,
      image:
        "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=400&q=80",
      rating: 5,
      reviews: 89,
    },
    {
      id: 10,
      name: "Tulip Bulbs (10pcs)",
      category: "seeds",
      price: 55,
      image:
        "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=400&q=80",
      rating: 4,
      reviews: 34,
    },
    {
      id: 11,
      name: "Basil Seeds",
      category: "seeds",
      price: 25,
      image:
        "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=400&q=80",
      rating: 5,
      reviews: 72,
    },
    {
      id: 12,
      name: "Organic Fertilizer",
      category: "care",
      price: 85,
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
      rating: 5,
      reviews: 93,
    },
    {
      id: 13,
      name: "Ceramic Pot (Large)",
      category: "care",
      price: 190,
      image:
        "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&q=80",
      rating: 4,
      reviews: 28,
    },
    {
      id: 14,
      name: "Plant Mister",
      category: "care",
      price: 45,
      image:
        "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&q=80",
      rating: 4,
      reviews: 45,
    },
    {
      id: 15,
      name: "Pruning Shears",
      category: "care",
      price: 120,
      image:
        "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80",
      rating: 5,
      reviews: 61,
    },
    {
      id: 16,
      name: "LED Grow Light",
      category: "care",
      price: 350,
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
      rating: 4,
      reviews: 37,
    },
  ];

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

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
              Our <span className="text-primary-400">Products</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-gray-200 max-w-2xl mx-auto"
            >
              Discover our extensive collection of premium plants and gardening
              supplies
            </motion.p>
          </div>
        </section>

        {/* Products Section */}
        <section className="section-padding bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Sidebar */}
              <motion.aside
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:w-64 flex-shrink-0"
              >
                <div className="bg-white rounded-xl p-6 shadow-lg sticky top-24">
                  <div className="flex items-center gap-2 mb-4">
                    <Filter size={20} className="text-primary-600" />
                    <h3 className="font-bold text-gray-900">Categories</h3>
                  </div>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => setActiveCategory(category.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                          activeCategory === category.id
                            ? "bg-primary-100 text-primary-700"
                            : "text-gray-600 hover:bg-gray-100"
                        }`}
                      >
                        <category.icon size={18} />
                        <span className="font-medium">{category.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.aside>

              {/* Products Grid */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex-1"
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                  <p className="text-gray-600">
                    Showing{" "}
                    <span className="font-bold text-gray-900">
                      {filteredProducts.length}
                    </span>{" "}
                    products
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />
                      <input
                        type="text"
                        placeholder="Search products..."
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Products */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.05 }}
                      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
                    >
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                        />
                        <button className="absolute top-3 right-3 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors">
                          <Heart
                            size={16}
                            className="text-gray-600 hover:text-red-500"
                          />
                        </button>
                        <span className="absolute top-3 left-3 bg-primary-600 text-white text-xs font-medium px-2 py-1 rounded capitalize">
                          {product.category}
                        </span>
                      </div>
                      <div className="p-4">
                        <div className="flex items-center gap-1 mb-2">
                          {[...Array(product.rating)].map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              className="text-yellow-400 fill-yellow-400"
                            />
                          ))}
                          <span className="text-sm text-gray-500 ml-1">
                            ({product.reviews})
                          </span>
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-1">
                          {product.name}
                        </h3>
                        <div className="flex items-center justify-between mt-3">
                          <span className="text-xl font-bold text-primary-600">
                            ₽{product.price}
                          </span>
                          <button className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center hover:bg-primary-700 transition-colors">
                            <ShoppingCart size={16} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Info Section */}
        <section className="section-padding bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-4">
                  <Droplets size={32} className="text-primary-600" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  Quality Guaranteed
                </h3>
                <p className="text-gray-600">
                  All our plants come with a health guarantee and care
                  instructions.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-4">
                  <TreeDeciduous size={32} className="text-primary-600" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  Organic & Sustainable
                </h3>
                <p className="text-gray-600">
                  All products are sourced responsibly using eco-friendly
                  practices.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-4">
                  <Package size={32} className="text-primary-600" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  Fast Delivery
                </h3>
                <p className="text-gray-600">
                  Safe and quick delivery to your doorstep anywhere in Bulgaria.
                </p>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default ProductsPage;
