import { useEffect, useState } from "react";
import "../App.css";

function Katalogus() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
      <main style={{ height: "100vh" }}></main>
  );
}

export default Katalogus;
