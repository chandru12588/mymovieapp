import React from "react";

export default function MovieCard({ movie, toggleFavorite, isFavorite }) {
  const imageUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` 
    : "https://via.placeholder.com/500x750?text=No+Image";

  return (
    <div className="bg-white dark:bg-gray-900 shadow rounded overflow-hidden relative">
      <img src={imageUrl} alt={movie.title} className="w-full h-64 object-cover"/>
      <div className="p-2">
        <h2 className="font-bold">{movie.title}</h2>
        <p className="text-sm text-gray-600">Rating: {movie.vote_average}</p>
        <p className="text-sm text-gray-500">Release: {movie.release_date}</p>
        <button 
          onClick={() => toggleFavorite(movie)} 
          className={`absolute top-2 right-2 p-1 rounded ${isFavorite ? "bg-red-600 text-white" : "bg-gray-200"}`}
        >
          ♥
        </button>
      </div>
    </div>
  );
}
