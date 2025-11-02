import axios from "axios";

const API_KEY = "114bb50dd299f56fc728e776029dc283"; // Replace with your actual API key


const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = async () => {
  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`);
  const data = await response.json();
  return data.results;
};

export const getSearchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&language=en-US`
  );
  const data = await response.json();
  return data.results;
};

export const getTopRatedMovies = async () => {
  const response = await fetch(`${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US&page=1`);
  /* The code `const data = await response.json(); return data.results;` is fetching the JSON data from
  the response object received from the API request and then returning the `results` property of
  that data. This is a common pattern in asynchronous JavaScript code where you await the response
  to be converted to JSON format and then extract the specific data you are interested in, in this
  case, the `results` property of the JSON data. */
  const data = await response.json();
  return data.results;
};

export const getHorrorMovies = async () => {
  const response = await fetch(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=27&language=en-US&page=1`
  ); // 27 is Horror genre ID
  const data = await response.json();
  return data.results;
};

export const getSciFiMovies = async () => {
  const response = await fetch(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=878&language=en-US&page=1`
  ); // 878 is Sci-Fi genre ID
  const data = await response.json();
  return data.results;
};

export const getComedyMovies = async () => {
  const response = await fetch(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=35&language=en-US&page=1`
  ); // 35 is Comedy genre ID
  const data = await response.json();
  return data.results;
};

export const getActionMovies = async () => {
  const response = await fetch(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=28&language=en-US&page=1`
  ); // 28 is Action genre ID
  const data = await response.json();
  return data.results;
};

export const getMovieDetails = async (movieId) => {
  const response = await fetch(
    `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&language=en-US&append_to_response=credits`
  );
  const data = await response.json();
  return data;
};

export const apiRequest = axios.create({
  baseURL: "http://localhost:4000/api",
  withCredentials: true,
});