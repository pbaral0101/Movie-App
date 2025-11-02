import React from 'react'
import { useNavigate } from 'react-router-dom';

const Moviecard = ({ title, movies }) => {
  const navigate = useNavigate();
  const handleSinglePage = (movieId) => {
      navigate (`/singlePage/${movieId}`)};
  return (
  
    <div>
      <h3 className="text-xl font-semibold mb-3 text-white">{title}</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {movies && movies.length > 0 ? (
          movies.map((movie) => (
            <div
              key={movie.id}
              className="bg-black rounded-lg p-3 hover:shadow-lg transition-all duration-300 hover:scale-105"
              style={{ maxWidth: '200px' }}
              onClick ={() => handleSinglePage(movie.id)}
            >
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="w-full h-auto rounded-lg mb-2"
              />
              <h3 className="text-base font-semibold text-white">{movie.title}</h3>
              <p className="text-xs text-gray-400">{movie.release_date}</p>
              <p className="text-xs text-gray-400 truncate">{movie.overview}</p>
              <p className="text-xs text-gray-400">{movie.caste}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-400">No movies available in this category.</p>
        )}
      </div>
    </div>
  );
};

export default Moviecard;