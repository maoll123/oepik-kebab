import React from "react";

export default function Hero() {
  return (
    <section
      id="home"
      className="h-screen flex flex-col justify-center items-center bg-[url('https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=1400&q=60')] bg-cover bg-center text-white text-center"
    >
      <div className="bg-black/50 w-full h-full flex flex-col justify-center items-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Selamat Datang di oepik kebab
        </h1>
        <p className="text-sm md:text-base mb-6 max-w-2xl">
          Penyedia bahan baku dan produk pendukung lainnya terbaik di Indonesia.
        </p>
        <a
          href="#produk"
          className="bg-red-700 hover:bg-red-800 text-white py-2 px-6 rounded-full transition"
        >
          Lihat Produk
        </a>
      </div>
    </section>
  );
}
