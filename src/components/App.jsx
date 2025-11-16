import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TentangKami from "./components/TentangKami";
import Produk from "./components/Produk";
import Harga from "./components/Harga";
import Kontak from "./components/Kontak";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="font-sans text-gray-800">
      <Navbar />
      <Hero />
      <TentangKami />
      <Produk />
      <Harga />
      <Kontak />
      <Footer />
    </div>
  );
}
