import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const cardVariants = {
    rest: { scale: 1, boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)" },
    hover: {
      scale: 1.05,
      boxShadow: "0px 8px 12px rgba(0, 0, 0, 0.2)",
      transition: { duration: 0.3 },
    },
  };

  return (
    <motion.div
      className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <h1 className="text-4xl font-bold text-white mb-8">About Our Movie App</h1>
      <div className="max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          className="bg-white p-6 rounded-lg"
          variants={cardVariants}
          whileHover="hover"
        >
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">Our Mission</h2>
          <p className="text-gray-600">
            Our movie app is dedicated to providing a seamless and engaging experience for movie
            enthusiasts. Discover a vast collection of films, from timeless classics to the latest
            blockbusters, all in one place.
          </p>
        </motion.div>
        <motion.div
          className="bg-white p-6 rounded-lg"
          variants={cardVariants}
          whileHover="hover"
        >
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">Features</h2>
          <p className="text-gray-600">
            Explore detailed movie information, watch trailers, and read reviews. Our intuitive
            interface and powerful search functionality make it easy to find your next favorite film.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default About;