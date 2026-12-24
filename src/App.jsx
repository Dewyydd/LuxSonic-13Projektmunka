import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import Katalogus from "./pages/Katalogus";
import Rendeles from "./pages/Rendeles";
import Profil from "./pages/Profil";
import Login from "./pages/Login";
import Register from "./pages/Register";

import "./App.css";
import Footer from "./Footer";
import Navbar from "./Navbar";
import MainHeader from "./MainHeader";
import Header from "./Header";

function AppContent() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className={menuOpen ? "menuOverlayVisible" : "menuOverlayInvisible"}>
      <Navbar closeMenu={() => setMenuOpen(false)} />
      {isHomePage ? (
        <MainHeader openMenu={() => setMenuOpen(true)} />
      ) : (
        <Header openMenu={() => setMenuOpen(true)} />
      )}
      <div id="menuOverlay" onClick={() => setMenuOpen(false)}></div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/galeria" element={<Gallery />} />
        <Route path="/katalogus" element={<Katalogus />} />
        <Route path="/rendeles" element={<Rendeles />} />
        <Route path="/profil" element={<Profil />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
