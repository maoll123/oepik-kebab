import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer"; // ✅ perbaikan di sini
import Home from "./pages/Home";

function App() {
  return (
    <div className="font-sans bg-white min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Home />
      </main>
      <Footer />
    </div>
  );
}

export default App;
