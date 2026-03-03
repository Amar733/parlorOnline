"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Shield, Award, Clock } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import { getHomePageAbout } from "@/lib/api";
import { useEffect, useState } from "react";

// Icon mapping
const iconMap = {
  Sparkles: Sparkles,
  Shield: Shield,
  Award: Award,
  Clock: Clock,
};

export default function AboutPage() {
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        setLoading(true);
        const response = await getHomePageAbout();
        // Assuming the response structure matches the API
        setAboutData(response.data); // Adjust based on actual API response structure
      } catch (err) {
        console.error("Error fetching about data:", err);
        setError("Failed to load about page content");
      } finally {
        setLoading(false);
      }
    };

    fetchAboutData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500" />
      </div>
    );
  }

  if (error || !aboutData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error || "No data available"}</p>
          <Button onClick={() => window.location.reload()} variant="outline">
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  // Extract story and values from API response
  const story = aboutData.story || [];
  const values = aboutData.values || [];

  return (
    <div className="min-h-screen bg-white">
      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-8 md:px-12 lg:px-16">
          {story.length > 0 && (
            <>
              <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                    {story[0]?.title}
                  </h2>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    {story[0]?.description}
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
                    src={story[0]?.image}
                    alt={story[0]?.title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>

              {story.length > 1 && (
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl shadow-rose-500/20 md:order-1"
                  >
                    <img
                      src={story[1]?.image}
                      alt={story[1]?.title}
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
                      {story[1]?.title}
                    </h2>
                    <p className="text-gray-700 text-lg leading-relaxed">
                      {story[1]?.description}
                    </p>
                    <div className="mt-8 h-1 w-20 bg-gradient-to-r from-rose-400 to-pink-300 rounded-full" />
                  </motion.div>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Values Section */}
      {values.length > 0 && (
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
              {values.map((value, idx) => {
                // Dynamically render the icon based on the icon name from API
                const IconComponent = iconMap[value.icon] || Sparkles;
                
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="group p-8 bg-white border border-gray-200 rounded-2xl hover:border-rose-300 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-rose-500/10"
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-rose-500/10 to-pink-500/10 rounded-xl flex items-center justify-center mb-6 text-rose-500 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {value.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
