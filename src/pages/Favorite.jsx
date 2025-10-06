// src/pages/FavoritePage.jsx
import { useMemo } from "react";
import { Heart, Utensils } from "lucide-react";
import { ALL_RECIPES } from "../utils/data";
import RecipeGrid from "../components/makanan/RecipeGrid"; // Reusing the generic grid component

export default function FavoritePage({ onSelectRecipe, favorites, toggleFavorite }) {
  // Filter resep yang ada di daftar favorites
  const favoriteRecipes = useMemo(() => {
    // Cari resep lengkap dari ALL_RECIPES berdasarkan ID yang ada di state favorites
    // Gunakan map untuk memastikan urutan sesuai favorites state jika perlu, tapi filter lebih mudah.
    return ALL_RECIPES.filter(recipe => favorites.includes(recipe.id));
  }, [favorites]);


  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-pink-50 pb-20 md:pb-8">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <h1 className="text-3xl md:text-5xl font-bold text-slate-800 text-center mb-4 flex items-center justify-center">
            <Heart className="text-red-500 mr-4 h-8 w-8 md:h-12 md:w-12 fill-current" />
            Resep Favoritku
        </h1>
        <p className="text-center text-slate-500 max-w-2xl mx-auto mb-8">
            Kumpulan resep masakan dan minuman pilihan terbaik Anda.
        </p>

        {favoriteRecipes.length === 0 ? (
            <div className="text-center py-16 flex flex-col items-center">
                <Utensils size={64} className="text-gray-300 mb-6" />
                <p className="text-xl text-slate-500 font-medium">
                    Belum ada resep favorit.
                </p>
                <p className="text-slate-400 mt-2">
                    Cari dan tambahkan resep yang Anda suka untuk ditampilkan di sini!
                </p>
            </div>
        ) : (
            <RecipeGrid 
                recipes={favoriteRecipes} 
                onSelectRecipe={onSelectRecipe} 
                favorites={favorites} 
                toggleFavorite={toggleFavorite}
            />
        )}
        
      </main>
    </div>
  );
}