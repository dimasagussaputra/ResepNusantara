// src/pages/MakananPage.jsx

import { useState, useEffect } from 'react';
import { ResepMakanan } from '../data/makanan';
import RecipeGrid from '../components/makanan/RecipeGrid';

export default function MakananPage({ favorites, onToggleFavorite, onOpenDetail }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [bahanQuery, setBahanQuery] = useState('');
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 3;

  const allMakanan = Object.values(ResepMakanan.resep);

  useEffect(() => {
    let filtered = allMakanan;

    if (searchQuery.trim() !== '') {
      const lowercasedQuery = searchQuery.toLowerCase();
      filtered = filtered.filter(recipe =>
        recipe.name.toLowerCase().includes(lowercasedQuery)
      );
    }

    if (bahanQuery.trim() !== '') {
      const lowerBahan = bahanQuery.toLowerCase();
      filtered = filtered.filter(recipe =>
        recipe.ingredients.some(bahan => bahan.toLowerCase().includes(lowerBahan))
      );
    }

    // 🔹 Urutkan favorit agar muncul di page 1 sebelah kiri
    filtered = filtered.sort((a, b) => {
      const aFav = favorites.includes('makanan-' + a.id) ? 1 : 0;
      const bFav = favorites.includes('makanan-' + b.id) ? 1 : 0;
      return bFav - aFav;
    });

    setFilteredRecipes(filtered);
  }, [searchQuery, bahanQuery, allMakanan, favorites]);

  // Reset ke halaman 1 saat filter berubah
  useEffect(() => {
    setPage(1);
  }, [searchQuery, bahanQuery]);

  // Pagination
  const totalPages = Math.ceil(filteredRecipes.length / PAGE_SIZE);
  const paginatedRecipes = filteredRecipes.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 pb-20 md:pb-8">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          {/* Search Cari nama makanan */}
          <div className="relative w-full md:w-1/2">
            {/* Ikon search (absolute di kiri) */}
            <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 103.75 9.75a7.5 7.5 0 0012.9 6.9z" />
            </svg>
            <input
              type="text"
              placeholder="Cari nama makanan..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="border rounded-lg px-3 py-2 pl-10 w-full"
            />
          </div>

          {/* Filter bahan: bungkus dengan relative dan tambahkan ikon filter */}
          <div className="relative w-full md:w-1/2">
            {/* ikon filter (absolute di kiri) */}
            <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L15 12v5a1 1 0 01-.553.894l-4 2.5A1 1 0 019 19.5V12L3.293 6.707A1 1 0 013 6V4z" />
            </svg>
            <input
              type="text"
              placeholder="Filter bahan..."
              value={bahanQuery}
              onChange={e => setBahanQuery(e.target.value)}
              className="border rounded-lg px-3 py-2 pl-10 w-full"
            />
          </div>
        </div>
        <RecipeGrid
          recipes={paginatedRecipes}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
          onOpenDetail={onOpenDetail}
        />
        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-6">
            <button
              onClick={() => setPage(page - 1)}
              disabled={page === 1}
              className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Previous page"
            >
              {/* left arrow */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="text-sm font-medium text-gray-900">
              Halaman{' '}
              <span className="text-blue-600 font-semibold">
                {page}
              </span>{' '}
              dari {totalPages}
            </div>

            <button
              onClick={() => setPage(page + 1)}
              disabled={page === totalPages}
              className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed group"
              aria-label="Next page"
            >
              {/* right arrow (ikon akan berubah biru saat hover) */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700 group-hover:text-blue-600 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
