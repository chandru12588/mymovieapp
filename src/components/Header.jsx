import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Movie App</h1>
      <nav className="flex gap-3">
        <Link to="/" className="hover:text-green-400">Home</Link>
        <Link to="/favorites" className="hover:text-green-400">Favorites</Link>
      </nav>
    </header>
  );
}
