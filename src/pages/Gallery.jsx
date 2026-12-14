import { useRef, useState } from "react";
import "../App.css";
import "./Gallery.css";

function Gallery() {
  return (
    <main className="GalleryMain">
      <header className="GalleryHeader">
        <p className="kisSzoveg">Galéria</p>
        <h1>Eszközeink munka közben</h1>
      </header>

      <div className="GalleryFilters" role="group" aria-label="Képek szűrése">
        <button type="button" className="gomb gombLight">
          TESZT
        </button>
      </div>

      <ul className="GalleryGrid">
        <li>
          <button type="button">
            <img src="" alt="" loading="lazy" />
            <span className="GalleryCaption"></span>
          </button>
        </li>

        <li>
          <button type="button">
            <img src="" alt="" loading="lazy" />
            <span className="GalleryCaption"></span>
          </button>
        </li>

        <li>
          <button type="button">
            <img src="" alt="" loading="lazy" />
            <span className="GalleryCaption"></span>
          </button>
        </li>

        <li>
          <button type="button">
            <img src="" alt="" loading="lazy" />
            <span className="GalleryCaption"></span>
          </button>
        </li>

        <li>
          <button type="button">
            <img src="" alt="" loading="lazy" />
            <span className="GalleryCaption"></span>
          </button>
        </li>

        <li>
          <button type="button">
            <img src="" alt="" loading="lazy" />
            <span className="GalleryCaption"></span>
          </button>
        </li>
      </ul>
    </main>
  );
}

export default Gallery;
