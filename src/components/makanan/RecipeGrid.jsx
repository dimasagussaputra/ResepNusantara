// src/components/makanan/RecipeGrid.jsx
import { useState, useEffect, useRef } from "react";
import RecipeCard from "../RecipeCard"; // NEW IMPORT

// Pastikan onSelectRecipe, favorites, dan toggleFavorite diterima di sini
export default function RecipeGrid({ recipes, onSelectRecipe, favorites, toggleFavorite }) {
  const [visibleCards, setVisibleCards] = useState(new Set());
  const cardRefs = useRef([]);

  useEffect(() => {
    cardRefs.current = cardRefs.current.slice(0, recipes.length);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index);

            setTimeout(() => {
              setVisibleCards((prev) => new Set(prev).add(index));
            }, (index % 3) * 150);
          }
        });
      },
      { threshold: 0.1 }
    );

    cardRefs.current.forEach((ref, index) => {
      if (ref) {
        ref.dataset.index = index;
        observer.observe(ref);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [recipes]);

  return (
    <section>
      {/* Hapus judul statis. Judul akan diatur di halaman utama. */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
        {recipes.map((recipe, index) => (
          <div
            key={recipe.id}
            ref={(el) => (cardRefs.current[index] = el)}
            className={`transform transition-all duration-700 ${
              visibleCards.has(index)
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            {/* Menggunakan RecipeCard untuk rendering per item */}
            <RecipeCard 
                recipe={recipe} 
                onSelectRecipe={onSelectRecipe}
                isFavorite={favorites.includes(recipe.id)}
                toggleFavorite={toggleFavorite}
            />
          </div>
        ))}
      </div>
      {recipes.length === 0 && (
        <div className="text-center py-16">
          <p className="text-slate-500">
            Resep tidak ditemukan. Coba kata kunci lain.
          </p>
        </div>
      )}
    </section>
  );
}