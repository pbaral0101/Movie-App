import React from 'react';
import { motion } from 'framer-motion';

const genres = [
  {
    name: 'Action',
    color: 'bg-red-600/70',
    image: 'https://www.mensjournal.com/.image/t_share/MjAwMTI5OTQ3NTM5MzUwNjM2/edge-of-tomorrow-wide.jpg',
  },
  {
    name: 'Comedy',
    color: 'bg-yellow-500/70',
    image: 'https://i.redd.it/o45djrmj2n0d1.jpeg',
  },
  {
    name: 'Drama',
    color: 'bg-blue-600/70',
    image: 'https://i.ebayimg.com/images/g/NgYAAOSwO7hizBMA/s-l1200.jpg',
  },
  {
    name: 'Sci-Fi',
    color: 'bg-purple-600/70',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwnXpt3DfN0fW6EkUqit0ImCJo79j9G_Z_YQ&s',
  },
  {
    name: 'Horror',
    color: 'bg-gray-800/70',
    image: 'https://i0.wp.com/www.denverpost.com/wp-content/uploads/2024/10/TDP-Z-Horror-Movie-posters-05.jpg?fit=620%2C9999px&ssl=1',
  },
  {
    name: 'Romance',
    color: 'bg-pink-600/70',
    image: 'https://hips.hearstapps.com/hmg-prod/images/lead-image-book-template-01-1-1671039379.jpg?crop=0.503xw:1.00xh;0.250xw,0&resize=640:*480&resize=640:*',
  },
  {
    name: 'Thriller',
    color: 'bg-green-600/70',
    image: 'https://cdn.kinocheck.com/i/q3cu3q40q1.jpg',
  },
  {
    name: 'Adventure',
    color: 'bg-orange-600/70',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=60',
  },
];

const GenreCard = ({ genre }) => {
  return (
    <motion.div
      className={`relative p-8 rounded-xl shadow-xl text-white text-center cursor-pointer overflow-hidden bg-cover bg-center`}
      style={{ backgroundImage: `url(${genre.image})` }}
      whileHover={{
        scale: 1.1,
        rotate: 2,
        transition: { duration: 0.4, ease: 'easeOut' },
      }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: genres.indexOf(genre) * 0.1 }}
    >
      <div className={`absolute inset-0 ${genre.color} opacity-70`}></div>
      <h2 className="relative text-2xl font-bold z-10">{genre.name}</h2>
    </motion.div>
  );
};

const Genres = () => {
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold text-white mb-10">Explore Movie Genres</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl">
        {genres.map((genre, index) => (
          <GenreCard key={index} genre={genre} />
        ))}
      </div>
    </div>
  );
};

export default Genres;