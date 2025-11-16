import React, { useState } from "react";
import { Link } from "react-scroll";
import logo from "./assets/logo.png"; 


export default function Navbar() {
  const [logoError, setLogoError] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
        <div className="flex items-center space-x-2">
          <img
            src={
              logoError
                ? "https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=100&q=80"
                : logo
            }
            onError={() => setLogoError(true)}
            alt="Oepik Kebab Logo"
            className="h-10 w-10 rounded-full object-cover border border-gray-200"
          />
          <span className="text-xl font-bold text-red-700">Oepik Kebab</span>
        </div>

        <div className="space-x-6 text-sm font-medium">
          {["home", "tentang", "produk", "harga", "kontak"].map((item) => (
            <Link
              key={item}
              to={item}
              smooth
              duration={500}
              offset={-70}
              className="cursor-pointer text-gray-700 hover:text-red-700 transition-colors"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
