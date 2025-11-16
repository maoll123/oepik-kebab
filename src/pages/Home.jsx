import React from "react";
import TentangKami from "../components/Tentangkami";
import Produk from "../components/Produk";
import Harga from "../components/Harga";
import Kontak from "../components/Kontak";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col justify-center items-center bg-[url('https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=1400&q=80')] bg-cover bg-center text-white"
      >
        <div className="bg-black/60 p-10 rounded-xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Oepik </h1>
          <p className="max-w-lg mx-auto text-sm md:text-base mb-6">
            Penyedia bahan baku kebab dan produk pendukung terbaik di seluruh Indonesia.
          </p>
          <a
            href="#produk"
            className="bg-red-700 hover:bg-red-800 text-white px-6 py-3 rounded-full transition"
          >
            Lihat Produk
          </a>
        </div>
      </section>

      <TentangKami />
      <Produk />
      <Harga />
      <Kontak />
    </div>
  );
}
