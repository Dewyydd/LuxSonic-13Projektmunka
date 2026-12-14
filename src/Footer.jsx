import { useState } from "react";
import { Link } from "react-router-dom";
import "./App.css";

function Footer() {
  return (
    <>
      <footer>
        <div className="footerOszlopok">
          <div>
            <h2>Oldalak</h2>
            <a><Link to="/">Főoldal</Link></a>
            <a><Link to="/katalogus">Eszközkatalógus</Link></a>
            <a><Link to="/rendeles">Rendelés</Link></a>
            <a><Link to="/galeria">Galéria</Link></a>
            <a><Link to="/profil">Profil</Link></a>
          </div>
          <div>
            <h2>Ügyfélszolgálat</h2>
            <a href="#">Bérlési feltételek</a>
            <a href="#">Szállítás és átvétel</a>
            <a href="#">Kaució és biztosítás</a>
            <a href="#">Gyakori kérdések</a>
            <a href="#">Kapcsolat</a>
          </div>
          <div>
            <h2>Közösségi média</h2>
            <a href="https://facebook.com" target="blank">Facebook</a>
            <a href="https://instagram.com" target="blank">Instagram</a>
            <a href="https://youtube.com" target="blank">YouTube</a>
            <a href="https://tiktok.com" target="blank">TikTok</a>
            <a href="https://linkedin.com" target="blank">LinkedIn</a>
          </div>
          <div>
            <h2>Elérhetőség</h2>
            <address>
              <a href="mailto:info@luxsonic.hu">info@luxsonic.hu</a>
              <a href="tel:+3612345678">+36 1 234 5678</a>
              <span>Budapest, Minta utca 1.</span>
            </address>
          </div>
        </div>

        <div className="footerLegal">
          <a href="#">Adatvédelem</a>
          <a href="#">Süti szabályzat</a>
          <a href="#">ÁSZF</a>
        </div>
        <p className="nagyFooter">LuxSonic</p>
        <p className="copyright">© LuxSonic 2026</p>
      </footer>
    </>
  );
}

export default Footer;
