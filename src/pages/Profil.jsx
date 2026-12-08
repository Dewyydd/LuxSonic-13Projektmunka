import { useEffect, useState } from "react";
import "../App.css";


function Profil() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
      <main style={{ height: "100vh", backgroundColor: "#47633e" }}></main>
  );
}

export default Profil;
