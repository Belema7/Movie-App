import React, { useContext, useState } from "react";
import { MovieContext } from "../context/MovieContext";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";

const API_KEY = "1fcc490e";

function Home() {
  const { query, setQuery, movies, setMovies, favorites, toggleFavorite } = useContext(MovieContext);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [fadeKey, setFadeKey] = useState(0);

  const searchMovies = async () => {
    if (!query.trim()) return;
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`);
      const data = await response.json();

      if (data.Response === "False") {
        setError(data.Error);
        setMovies([]);
      } else {
        setMovies(data.Search);
        setFadeKey(prev => prev + 1);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const isMovieFavorite = (id) => favorites.some((fav) => fav.imdbID === id);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4">
      <h1 className="text-3xl font-bold text-center mb-6">Search Movies</h1>

      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && searchMovies()}
          className="px-8 py-4 rounded-l-lg w-96 text-white outline-none bg-gray-800 border border-gray-700"
        />
        <button
          onClick={searchMovies}
          className="px-4 py-2 bg-green-500 hover:bg-green-600 rounded-r-lg"
        >
          Search
        </button>
      </div>

      {loading && <p className="text-center text-gray-400">Loading...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <div
            key={movie.imdbID + fadeKey}
            className="bg-gray-800 p-3 rounded-lg shadow-md hover:shadow-lg transition-all flex flex-col animate-fadeIn"
          >
            <img
              src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x445"}
              alt={movie.Title}
              className="w-full h-64 object-cover rounded"
            />
            <h2 className="text-lg font-semibold mt-2">{movie.Title}</h2>
            <p className="text-sm text-gray-400">{movie.Year}</p>

            <button
              onClick={() => toggleFavorite(movie)}
              className="mt-auto text-2xl hover:scale-110 transition-transform text-red-500"
            >
              {isMovieFavorite(movie.imdbID) ? (
                <AiFillHeart />
              ) : (
                <AiOutlineHeart />
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
