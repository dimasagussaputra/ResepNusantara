// src/pages/RecipeListPage.jsx
import { useState, useEffect, useMemo } from "react";
import { Search } from "lucide-react";
import { ALL_RECIPES } from "../utils/data"; // Import ALL_RECIPES
import RecipeGrid from "../components/makanan/RecipeGrid";
import Pagination from "../components/common/Pagination";

// Terima prop favorites dan toggleFavorite
export default function RecipeListPage({ onSelectRecipe, favorites, toggleFavorite }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all"); // 'all', 'makanan', 'minuman'
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const allRecipes = useMemo(() => ALL_RECIPES, []); // Gunakan data gabungan

  useEffect(() => {
    const lowercasedQuery = searchQuery.toLowerCase();
    
    // Filter berdasarkan tipe dan query pencarian
    const filtered = allRecipes.filter((recipe) => {
        const matchesQuery = searchQuery.trim() === "" || recipe.name.toLowerCase().includes(lowercasedQuery);
        const matchesType = activeFilter === "all" || recipe.type === activeFilter;
        return matchesQuery && matchesType;
    });

    setFilteredRecipes(filtered);
    setCurrentPage(1); // Reset ke halaman 1 setiap filter/search berubah
  }, [searchQuery, activeFilter, allRecipes]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredRecipes.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredRecipes.length / itemsPerPage);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 pb-20 md:pb-8">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <h1 className="text-3xl md:text-5xl font-bold text-slate-800 text-center mb-4">
            Jelajahi Semua Resep
        </h1>
        <p className="text-center text-slate-500 max-w-2xl mx-auto mb-8">
            Temukan inspirasi masakan dan minuman Nusantara favoritmu.
        </p>

        {/* Filter and Search Bar */}
        <div className="mb-8 md:mb-12">
            <div className="relative max-w-lg mx-auto mb-6">
                <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari resep makanan atau minuman..."
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-full shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                />
                <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
                />
            </div>

            {/* Filter Buttons */}
            <div className="flex justify-center space-x-4">
                <button 
                    onClick={() => setActiveFilter('all')}
                    className={`px-4 py-2 rounded-full font-semibold transition-colors ${activeFilter === 'all' ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-200 text-slate-700 hover:bg-gray-300'}`}
                >
                    Semua Resep
                </button>
                <button 
                    onClick={() => setActiveFilter('makanan')}
                    className={`px-4 py-2 rounded-full font-semibold transition-colors ${activeFilter === 'makanan' ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-200 text-slate-700 hover:bg-gray-300'}`}
                >
                    Makanan
                </button>
                <button 
                    onClick={() => setActiveFilter('minuman')}
                    className={`px-4 py-2 rounded-full font-semibold transition-colors ${activeFilter === 'minuman' ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-200 text-slate-700 hover:bg-gray-300'}`}
                >
                    Minuman
                </button>
            </div>
        </div>

        <RecipeGrid 
            recipes={currentItems} 
            onSelectRecipe={onSelectRecipe} 
            favorites={favorites} 
            toggleFavorite={toggleFavorite}
        />

        <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => setCurrentPage(page)}
        />
        </main>
    </div>
    );
}