// src/main.jsx
import { StrictMode, useState, useEffect } from "react"; 
import { createRoot } from "react-dom/client";
import SplashScreen from "./pages/SplashScreen";
import HomePage from "./pages/HomePage";
// import MakananPage from "./pages/MakananPage"; // DIHAPUS/GANTI
// import MinumanPage from "./pages/MinumanPage"; // DIHAPUS/GANTI
import ProfilePage from "./pages/ProfilePage";
import DetailPage from "./pages/DetailPage";
import DesktopNavbar from "./components/navbar/DesktopNavbar";
import MobileNavbar from "./components/navbar/MobileNavbar";
import RecipeListPage from "./pages/RecipeListPage"; // NEW/REPLACEMENT
import FavoritePage from "./pages/FavoritePage"; // NEW
import "./index.css";
import PWABadge from "./PWABadge";
import { getRecipeById } from "./utils/data"; // NEW UTILS IMPORT

function AppRoot() {
  const [showSplash, setShowSplash] = useState(true);
  // Mengubah 'makanan'/'minuman' menjadi 'resep' dan menambahkan 'favorite'
  const [currentPage, setCurrentPage] = useState("home"); 
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  
  // State untuk menyimpan ID resep favorit
  // Inisialisasi dari localStorage jika ada
  const [favorites, setFavorites] = useState(() => {
    try {
      const storedFavorites = localStorage.getItem('resepNusantaraFavorites');
      return storedFavorites ? JSON.parse(storedFavorites) : [];
    } catch (e) {
      console.error("Could not load favorites from localStorage", e);
      return [];
    }
  });

  // Effect untuk menyimpan favorites ke localStorage setiap kali berubah
  useEffect(() => {
    try {
      localStorage.setItem('resepNusantaraFavorites', JSON.stringify(favorites));
    } catch (e) {
      console.error("Could not save favorites to localStorage", e);
    }
  }, [favorites]);

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  const handleNavigation = (page) => {
    setCurrentPage(page);
    setSelectedRecipe(null);
  };

  // Memastikan kita mendapatkan objek resep lengkap yang berisi ID unik
  const handleSelectRecipe = (recipe) => {
    const fullRecipe = getRecipeById(recipe.id) || recipe;
    setSelectedRecipe(fullRecipe);
  };

  const handleBack = () => {
    setSelectedRecipe(null);
  };

  // Fungsi untuk menambah/menghapus resep dari favorit
  const toggleFavorite = (recipeId) => {
    setFavorites(prevFavorites => {
      if (prevFavorites.includes(recipeId)) {
        // Hapus dari favorit
        return prevFavorites.filter(id => id !== recipeId);
      } else {
        // Tambahkan ke favorit
        return [...prevFavorites, recipeId];
      }
    });
  };

  const renderCurrentPage = () => {
    if (selectedRecipe) {
      return (
        <DetailPage 
          recipe={selectedRecipe} 
          onBack={handleBack} 
          isFavorite={favorites.includes(selectedRecipe.id)}
          toggleFavorite={() => toggleFavorite(selectedRecipe.id)} 
        />
      );
    }

    switch (currentPage) {
      case "home":
        return <HomePage onSelectRecipe={handleSelectRecipe} />;
      case "resep": // Halaman resep terpadu
        return (
          <RecipeListPage 
            onSelectRecipe={handleSelectRecipe} 
            favorites={favorites} 
            toggleFavorite={toggleFavorite}
          />
        );
      case "favorite": // Halaman favorit baru
        return (
          <FavoritePage 
            onSelectRecipe={handleSelectRecipe} 
            favorites={favorites} 
            toggleFavorite={toggleFavorite}
          />
        );
      case "profile":
        return <ProfilePage />;
      default:
        return <HomePage onSelectRecipe={handleSelectRecipe} />;
    }
  };

  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {!selectedRecipe && (
        <>
          <DesktopNavbar
            currentPage={currentPage}
            onNavigate={handleNavigation}
          />
          <MobileNavbar
            currentPage={currentPage}
            onNavigate={handleNavigation}
          />
        </>
      )}
      <main className="min-h-screen">{renderCurrentPage()}</main>
      <PWABadge />
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AppRoot />
  </StrictMode>
);