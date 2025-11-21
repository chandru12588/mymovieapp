import React, { useEffect, useState } from "react";
import { getPopularMovies, searchMovies } from "../api";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [query, setQuery] = useState("");
  const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem("favorites") || "[]"));

  useEffect(() => {
    const fetchMovies = async () => {
      const data = query ? await searchMovies(query, page) : await getPopularMovies(page);
      setMovies(data.results);
      setTotalPages(data.total_pages);
    };
    fetchMovies();
  }, [page, query]);

  const toggleFavorite = (movie) => {
    let updated;
    if(favorites.find(f => f.id === movie.id)) {
      updated = favorites.filter(f => f.id !== movie.id);
    } else {
      updated = [...favorites, movie];
    }
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  }

  return (
    <div className="container mx-auto p-4 space-y-4">
      <input 
        type="text" 
        placeholder="Search movies..." 
        value={query} 
        onChange={e => setQuery(e.target.value)} 
        className="w-full p-2 border rounded"
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {movies.map(m => (
          <MovieCard 
            key={m.id} 
            movie={m} 
            toggleFavorite={toggleFavorite} 
            isFavorite={favorites.some(f => f.id === m.id)}
          />
        ))}
      </div>

      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage}/>
    </div>
  );
}
