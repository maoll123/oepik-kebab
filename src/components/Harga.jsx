import React from "react";
import basicImg from "../assets/basic.png";
import premiumImg from "../assets/premium.png";

export default function Harga() {
  const paketList = [
    {
      nama: "Paket Basic",
      harga: "Rp 10k",
      deskripsi: "Cocok sebagai camilan yang mengenyangkan dan praktis dengan harga terjangkau.",
      gambar: basicImg,
      border: false,
    },
    {
      nama: "Paket Premium",
      harga: "Rp 25k",
      deskripsi:
        " Menggunakan daging pilihan berkualitas tinggi (sapi atau ayam) dengan porsi melimpah. Daging diolah dengan rempah pilihan yang menghasilkan tekstur empuk, rasa gurih, dan sedikit minyak.",
      gambar: premiumImg,
      border: true,
    },
  ];

  return (
    <section id="harga" className="py-20 bg-gradient-to-b from-gray-50 to-gray-100 text-center">
      <h2 className="text-4xl font-extrabold text-red-700 mb-12 tracking-tight">
        Paket Harga
      </h2>

      <div className="flex flex-wrap justify-center gap-10 px-6">
        {paketList.map((paket, i) => (
          <div
            key={i}
            className={`relative bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 w-80 p-6 flex flex-col items-center ${
              paket.border ? "border-2 border-red-600" : ""
            }`}
          >
            <img
              src={paket.gambar}
              alt={paket.nama}
              className="w-28 h-28 object-contain mb-6 transform transition-transform duration-300 hover:scale-105"
            />
            <h3 className="font-bold text-xl text-gray-800 mb-2">{paket.nama}</h3>
            <p className="text-3xl font-extrabold text-red-700 mb-4">
              {paket.harga}
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              {paket.deskripsi}
            </p>

            {paket.border && (
              <span className="absolute top-4 right-4 bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                Best Seller
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
