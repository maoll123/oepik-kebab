import React from "react";
import { Mail, Instagram, Phone } from "lucide-react";

export default function Kontak() {
  return (
    <section id="kontak" className="py-20 bg-gray-50 text-gray-800">
      <div className="max-w-6xl mx-auto px-6">
        {/* Judul */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-red-700 mb-4">
            Hubungi Kami
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Kami siap membantu Anda untuk pemesanan, kerja sama, atau informasi lebih lanjut.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Form Kontak */}
          <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
            <form className="space-y-5">
              <div className="text-left">
                <label className="block text-sm font-medium mb-1 text-gray-700">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  placeholder="Masukkan nama Anda"
                  className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-red-600 focus:outline-none"
                />
              </div>

              <div className="text-left">
                <label className="block text-sm font-medium mb-1 text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Masukkan email Anda"
                  className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-red-600 focus:outline-none"
                />
              </div>

              <div className="text-left">
                <label className="block text-sm font-medium mb-1 text-gray-700">
                  Pesan
                </label>
                <textarea
                  rows="4"
                  placeholder="Tulis pesan Anda di sini..."
                  className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-red-600 focus:outline-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-red-700 hover:bg-red-800 text-white font-semibold py-2 rounded-xl transition"
              >
                Kirim Pesan
              </button>
            </form>
          </div>

          {/* Info Kontak */}
          <div className="flex flex-col justify-center items-center text-center md:items-start md:text-left space-y-6">
            <h3 className="text-2xl font-bold text-red-700">
              Informasi Kontak
            </h3>
            <p className="text-gray-600 max-w-md">
              Anda juga dapat menghubungi kami melalui media sosial di bawah ini:
            </p>

            <div className="space-y-4">
              <a
                href="mailto:ahmadyasarmaulana@gmail.com"
                className="flex items-center gap-3 text-gray-700 hover:text-red-700 transition"
              >
                <Mail className="w-5 h-5" />
                <span>ahmadyasarmaulana@gmail.com</span>
              </a>

              <a
                href="https://www.instagram.com/mulkkebabfood"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-700 hover:text-red-700 transition"
              >
                <Instagram className="w-5 h-5" />
                <span>@oepik</span>
              </a>

              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-700 hover:text-red-700 transition"
              >
                <Phone className="w-5 h-5" />
                <span>+62 812-3456-7890</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
