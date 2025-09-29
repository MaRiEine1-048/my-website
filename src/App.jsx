import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/sidebar";
import Home from "./pages/home";
import Check from "./pages/check";
import Char from "./pages/char";
import Subcha from "./pages/sub";
import About from "./pages/about";

export default function App() {

  return (
   <div className="min-h-screen w-screen flex flex-col">
      {/* ชื่อ Application */}
      <header className="bg-emerald-800 text-white p-4" >
        <h1>AN318 React Class</h1>
        </header>
        <Sidebar></Sidebar>
      <div className="flex flex-1">
        {/* หน้าจอหลัก */}
        <main className="flex-1 p-6 bg-white">
         <Routes>
          <Route path="/" element={<Home />} />
          <Route path="check" element={<Check />} />
          <Route path="char" element={<Char />} />
          <Route path="sub" element={<Subcha />} />
          <Route path="about" element={<About />} />
          </Routes>
        </main>
      </div>
      <footer className="bg-gray-700 text-white p-4 text-center">2025 Copyright</footer>
    </div>
  )
}