import React from 'react';
import { motion } from 'framer-motion';

const Banner = () => {
  // Animation variants for the container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  // Animation variants for the heading
  const headingVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut', delay: 0.2 },
    },
  };

  // Animation variants for the button
  const buttonVariants = {
    rest: { scale: 1 },
    hover: { scale: 1.05, transition: { duration: 0.3, ease: 'easeOut' } },
  };

  return (
    <motion.div
      className="relative bg-gradient-to-r from-gray-900 to-gray-700 text-white py-16 px-4 sm:px-6 lg:px-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="max-w-7xl mx-auto text-center">
        <motion.h1
          className="text-4xl sm:text-5xl font-bold mb-4"
          variants={headingVariants}
        >
          Discover Your Next Favorite Movie
        </motion.h1>
        <p className="text-lg sm:text-xl mb-6">
          Explore a vast collection of movies, from timeless classics to the latest blockbusters.
        </p>
        <motion.a
          href="#movies"
          className="inline-block bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg"
          variants={buttonVariants}
          initial="rest"
          whileHover="hover"
        >
          Browse Movies
        </motion.a>
      </div>
    </motion.div>
  );
};

export default Banner;