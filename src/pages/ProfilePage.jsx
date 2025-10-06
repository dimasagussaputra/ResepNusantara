// src/pages/ProfilePage.jsx

import { useState } from "react";
import { ResepMakanan } from '../data/makanan';
import { ResepMinuman } from '../data/minuman';
import { Star } from 'lucide-react';

export default function ProfilePage({ favorites = [], onOpenDetail }) {
  // Ambil semua resep makanan & minuman
  const makananList = Object.values(ResepMakanan.resep);
  const minumanList = Object.values(ResepMinuman.resep);
  // Filter yang ada di favorites
  const favoriteMakanan = makananList.filter(item => favorites.includes('makanan-' + item.id));
  const favoriteMinuman = minumanList.filter(item => favorites.includes('minuman-' + item.id));
  const [isEditing, setIsEditing] = useState(false);
  const [nama, setNama] = useState("Dimas Agus Saputra");
  const [kelompok, setKelompok] = useState("Kelompok 20");
  const [email, setEmail] = useState("dimasagussaputra@students.undip.ac.id");
  const [foto, setFoto] = useState(
    "https://ui-avatars.com/api/?name=Dimas+Agus+Saputra&background=0D8ABC&color=fff&size=96"
  );

  const handleSave = () => {
    setIsEditing(false);
    alert("Profil berhasil diperbarui!");
  };

  return (
    <div className="p-4 md:p-8 pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Profile Pengguna
        </h1>
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center mb-4">
            <img
              src={foto}
              alt="Foto Profil"
              className="w-24 h-24 rounded-full mr-6 border-4 border-blue-300 object-cover"
            />
            <div>
              {!isEditing ? (
                <>
                  <h2 className="text-xl font-bold text-gray-700">{nama}</h2>
                  <p className="text-gray-600">{kelompok}</p>
                  <p className="text-gray-600">
                    Email:{" "}
                    <a
                      href={`mailto:${email}`}
                      className="text-blue-500 underline"
                    >
                      {email}
                    </a>
                  </p>
                </>
              ) : (
                <div className="space-y-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-600">
                      URL Foto Profil
                    </label>
                    <input
                      type="text"
                      value={foto}
                      onChange={(e) => setFoto(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-600">
                      Nama
                    </label>
                    <input
                      type="text"
                      value={nama}
                      onChange={(e) => setNama(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-600">
                      Kelompok
                    </label>
                    <input
                      type="text"
                      value={kelompok}
                      onChange={(e) => setKelompok(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-600">
                      Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-4">
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600"
              >
                Edit Profil
              </button>
            ) : (
              <div className="flex space-x-2">
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600"
                >
                  Simpan
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 bg-gray-400 text-white rounded-lg shadow hover:bg-gray-500"
                >
                  Batal
                </button>
              </div>
            )}
          </div>

          <hr className="my-4" />
          <p className="text-gray-700">
            Selamat datang di halaman profil! Di sini Anda dapat melihat informasi pribadi dan aktivitas resep yang telah Anda buat di aplikasi Resep Nusantara.
          </p>
          {/* Daftar Favorite */}
          <hr className="my-4" />
          <div className="mt-6">
            <h2 className="text-xl font-bold flex items-center gap-2 mb-2">
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" /> Resep Favorit
            </h2>
            <div>
              <h3 className="font-semibold mb-1">Makanan:</h3>
              {favoriteMakanan.length === 0 ? (
                <p className="text-gray-500 mb-2">Belum ada makanan favorit.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  {favoriteMakanan.map(recipe => (
                    <div key={recipe.id} className="flex items-center gap-4 bg-gray-100 rounded-lg p-2">
                      <img src={recipe.image_url} alt={recipe.name} className="w-16 h-16 object-cover rounded-lg" />
                      <div>
                        <div className="font-semibold">{recipe.name}</div>
                        <button
                          className="text-blue-500 underline text-sm"
                          onClick={() => onOpenDetail && onOpenDetail(recipe)}
                        >
                          Lihat Detail
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <h3 className="font-semibold mb-1">Minuman:</h3>
              {favoriteMinuman.length === 0 ? (
                <p className="text-gray-500">Belum ada minuman favorit.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {favoriteMinuman.map(recipe => (
                    <div key={recipe.id} className="flex items-center gap-4 bg-gray-100 rounded-lg p-2">
                      <img src={recipe.image_url} alt={recipe.name} className="w-16 h-16 object-cover rounded-lg" />
                      <div>
                        <div className="font-semibold">{recipe.name}</div>
                        <button
                          className="text-blue-500 underline text-sm"
                          onClick={() => onOpenDetail && onOpenDetail(recipe)}
                        >
                          Lihat Detail
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
