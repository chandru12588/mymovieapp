import React, { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites(JSON.parse(localStorage.getItem("favorites") || "[]"));
  }, []);

  const toggleFavorite = (movie) => {
    const updated = favorites.filter(f => f.id !== movie.id);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Your Favorites</h1>
      {favorites.length === 0 && <p>No favorite movies yet.</p>}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {favorites.map(m => (
          <MovieCard key={m.id} movie={m} toggleFavorite={toggleFavorite} isFavorite={true} />
        ))}
      </div>
    </div>
  );
}
