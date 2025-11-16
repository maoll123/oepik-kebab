import React from "react";
import kebabImage from "../assets/kebab.png";

export default function TentangKami() {
  return (
    <section id="tentang" className="py-20 bg-red-700 text-white px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        <div className="md:w-1/2">
          <h2 className="text-3xl font-semibold mb-4">Tentang Kami</h2>
          <p className="leading-relaxed text-sm md:text-base">
            Kami oepik menyediakan  kebab dan produk pendukung 
             lainnya di seluruh Indonesia. Dengan komitmen terhadap kualitas dan pelayanan, 
            kami siap menjadi mitra bisnis Anda.
          </p>
        </div>
        <div className="md:w-1/2 flex justify-center">
          <img
            src={kebabImage}
            alt="Kebab"
            className="rounded-2xl shadow-lg w-80 md:w-96"
          />
        </div>
      </div>
    </section>
  );
}
