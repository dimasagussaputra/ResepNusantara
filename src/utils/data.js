// src/utils/data.js
import { ResepMakanan } from "../data/makanan";
import { ResepMinuman } from "../data/minuman";

// Gabungkan semua resep dan tambahkan 'type' serta ID unik
const allRecipesMap = {};

Object.values(ResepMakanan.resep).forEach(recipe => {
    // Pastikan ID unik: tambahkan prefix 'makanan-'
    const uniqueId = `makanan-${recipe.id}`;
    allRecipesMap[uniqueId] = { 
        ...recipe, 
        id: uniqueId,
        type: 'makanan' 
    };
});

Object.values(ResepMinuman.resep).forEach(recipe => {
    // Pastikan ID unik: tambahkan prefix 'minuman-'
    const uniqueId = `minuman-${recipe.id}`;
    allRecipesMap[uniqueId] = { 
        ...recipe, 
        id: uniqueId,
        type: 'minuman' 
    };
});

export const ALL_RECIPES = Object.values(allRecipesMap);

// Fungsi helper untuk mendapatkan resep berdasarkan ID unik
export function getRecipeById(id) {
    return allRecipesMap[id];
}