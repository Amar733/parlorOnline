"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Shield, Award, Clock } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

const aboutPageData = {
  page: "about",
  section: "companyStory",
  data: {
  
    story: [
      {
        title: "Our Beginning",
        description:
          "Founded in 2009 by Evelyn Reed, our salon started as a small, cozy studio with a passion for precision and a love for natural beauty. Evelyn's vision was to create a space where clients felt not only pampered but truly seen and heard.",
        image:
          "https://images.unsplash.com/photo-1600948836101-f9ff52f7c7ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "A Philosophy of Care",
        description:
          "We believe beauty is an expression of your inner self. Our approach combines technical mastery with a holistic touch, using premium, often organic, products to ensure your hair and skin radiate health. We listen, we advise, and we create looks that move with your life.",
        image:
          "https://images.unsplash.com/photo-1560066984-13812b0c9d18?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      },
    ],
    values: [
      {
        icon: <Sparkles className="w-6 h-6" />,
        title: "Artistry First",
        description: "Every cut, color, and style is executed with the precision of an artist, tailored to your unique features.",
      },
      {
        icon: <Shield className="w-6 h-6" />,
        title: "Premium Integrity",
        description: "We use only the finest, ethically sourced products, prioritizing the long-term health of your hair and skin.",
      },
      {
        icon: <Award className="w-6 h-6" />,
        title: "Excellence Always",
        description: "Our team undergoes continuous training to master the latest trends and timeless techniques.",
      },
      {
        icon: <Clock className="w-6 h-6" />,
        title: "Timeless Experience",
        description: "From the moment you walk in, enjoy a serene, welcoming atmosphere designed for your relaxation.",
      },
    ],
    
   
  },
};

const pageContent = aboutPageData.data;

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
  

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-8 md:px-12 lg:px-16">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                {pageContent.story[0].title}
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                {pageContent.story[0].description}
              </p>
              <div className="mt-8 h-1 w-20 bg-gradient-to-r from-rose-400 to-pink-300 rounded-full" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl shadow-rose-500/20"
            >
              <img
                src={pageContent.story[0].image}
                alt={pageContent.story[0].title}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl shadow-rose-500/20 md:order-1"
            >
              <img
                src={pageContent.story[1].image}
                alt={pageContent.story[1].title}
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="md:order-2"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                {pageContent.story[1].title}
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                {pageContent.story[1].description}
              </p>
              <div className="mt-8 h-1 w-20 bg-gradient-to-r from-rose-400 to-pink-300 rounded-full" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-8 md:px-12 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pageContent.values.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group p-8 bg-white border border-gray-200 rounded-2xl hover:border-rose-300 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-rose-500/10"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-rose-500/10 to-pink-500/10 rounded-xl flex items-center justify-center mb-6 text-rose-500 group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



     
    </div>
  );
}