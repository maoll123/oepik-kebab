import React from "react";

// Import gambar lokal
import kebab1 from "../assets/daging-kebab/2.jpg";
import tortilla1 from "../assets/tortilla/2.jpg";
import saus1 from "../assets/saus/2.jpg";

export default function Produk() {
  const produkList = [
    {
      nama: "kebab spesial",
      gambar: kebab1,
    },
    {
      nama: "kebab original",
      gambar: tortilla1,
    },
    {
      nama: "maryam",
      gambar: saus1,
    },
  ];

  return (
    <section id="produk" className="py-20 bg-white text-center">
      <h2 className="text-3xl font-bold text-red-700 mb-12">Produk Kami</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {produkList.map((produk, i) => (
          <div
            key={i}
            className="bg-gray-50 border rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-4"
          >
            <img
              src={produk.gambar}
              alt={produk.nama}
              className="rounded-xl w-full h-60 object-cover mb-4"
            />
            <h3 className="font-semibold text-xl text-gray-800">
              {produk.nama}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}
