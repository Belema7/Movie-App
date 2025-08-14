import React, { useContext, useEffect, useState } from "react";
import { MovieContext } from "../context/MovieContext";
import { AiFillHeart } from "react-icons/ai";

function Favorites() {
  const { favorites, toggleFavorite } = useContext(MovieContext);
  const [fadeKey, setFadeKey] = useState(0);

  useEffect(() => {
    setFadeKey(prev => prev + 1);
  }, [favorites]);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4">
      <h1 className="text-3xl font-bold text-center mb-6">Your Favorites</h1>

      {favorites.length === 0 ? (
        <p className="text-center text-gray-400">No favorites yet.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {favorites.map((movie) => (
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
                <AiFillHeart />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
