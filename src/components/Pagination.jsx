import React from "react";

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  const pages = [];
  for(let i = 1; i <= Math.min(totalPages, 10); i++) pages.push(i);

  return (
    <div className="flex gap-2 justify-center mt-4">
      <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} className="px-3 py-1 bg-gray-200 rounded">Prev</button>
      {pages.map(p => (
        <button key={p} onClick={() => onPageChange(p)} className={`px-3 py-1 rounded ${p === currentPage ? "bg-green-600 text-white" : "bg-gray-200"}`}>
          {p}
        </button>
      ))}
      <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} className="px-3 py-1 bg-gray-200 rounded">Next</button>
    </div>
  );
}
