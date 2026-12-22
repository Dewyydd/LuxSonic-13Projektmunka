import { useRef, useState } from "react";
import "../App.css";
import "./Gallery.css";

const kepek = [
  {
    src: "/images/DSC1285.JPG",
    caption: "Kep A",
    category: "A",
  },
  {
    src: "/images/DSC1285.JPG",
    caption: "Kep B",
    category: "B",
  },
  {
    src: "/images/DSC1285.JPG",
    caption: "Kep C",
    category: "C",
  },
];

const categories = ["Összes"];

for (const kep of kepek) {
  if (!categories.includes(kep.category)) {
    categories.push(kep.category);
  }
}

function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("Összes");

  let filteredKepek = [];

  if (selectedCategory === "Összes") {
    filteredKepek = kepek;
  } else {
    for (const kep of kepek) {
      if (kep.category === selectedCategory) {
        filteredKepek.push(kep);
      }
    }
  }

  return (
    <main className="GalleryMain">
      <header className="GalleryHeader">
        <p className="kisSzoveg">Galéria</p>
        <h1>Eszközeink munka közben</h1>
      </header>

      <div className="GalleryFilters" role="group" aria-label="Képek szűrése">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`gomb ${selectedCategory === cat ? "gombDark" : "gombLight"}`}
            aria-pressed={selectedCategory === cat}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <ul className="GalleryGrid">
        {filteredKepek.map((kep) => (
          <li key={kep.id}>
            <button type="button">
              <img src={kep.src} alt={kep.caption} loading="lazy" />
              <span className="GalleryCaption">{kep.caption}</span>
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default Gallery;
