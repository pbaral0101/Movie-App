import React, { useEffect, useState } from "react";
import { getActionMovies, getComedyMovies, getHorrorMovies, getPopularMovies, getSciFiMovies } from "../Services/api";
import Moviecard from "../Component/Moviecard";

const Movies = () => {
  const [movieCategory, setMovieCategory] = useState({
    popular: [],
    action: [],
    horror: [],
    sciFi: [],
    comedy: []
  });

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        const actionMovies = await getActionMovies();
        const horrorMovies = await getHorrorMovies();
        const sciFiMovies = await getSciFiMovies();
        const comedyMovies = await getComedyMovies();

        setMovieCategory({
          popular: popularMovies,
          action: actionMovies,
          horror: horrorMovies,
          sciFi: sciFiMovies,
          comedy: comedyMovies
        });
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    };

    fetchMovies();
  }, []); // Empty dependency array to run useEffect only once on mount

  return (
    <div className="p-4 bg-gray-700">
      <h1 className="text-3xl font-bold mb-6">Movie Categories</h1>
      
      <div>
        <h2 className="text-2xl font-bold mb-4">Popular Movies</h2>
        <Moviecard title="Popular" movies={movieCategory.popular} />
      </div>
      
      <div>
        <h2 className="text-2xl font-bold mb-4">Action Movies</h2>
        <Moviecard title="Action" movies={movieCategory.action} />
      </div>
      
      <div>
        <h2 className="text-2xl font-bold mb-4">Horror Movies</h2>
        <Moviecard title="Horror" movies={movieCategory.horror} />
      </div>
      
      <div>
        <h2 className="text-2xl font-bold mb-4">Sci-Fi Movies</h2>
        <Moviecard title="Sci-Fi" movies={movieCategory.sciFi} />
      </div>
      
      <div>
        <h2 className="text-2xl font-bold mb-4">Comedy Movies</h2>
        <Moviecard title="Comedy" movies={movieCategory.comedy} />
      </div>
    </div>
  );
};

export default Movies;