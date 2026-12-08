import { useEffect, useState } from "react";

import "./App.css";
import Footer from "./Footer";
import Navbar from "./Navbar";
import MainHeader from "./MainHeader";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <>
      <div
        className={menuOpen ? "menuOverlayVisible" : "menuOverlayInvisible"}
      >
        <Navbar closeMenu={() => setMenuOpen(false)} />
        <MainHeader openMenu={() => setMenuOpen(true)} />
        <div id="menuOverlay" onClick={() => setMenuOpen(false)}></div>
        <main>
          <section id="underNavImg">
            <div className="underNavText">
              <h1 id="heroTitle">
                Profi felszerelés, amikor szükséged van rá.
              </h1>
              <div className="underNavGombok">
                <a href="#" className="gomb gombLight">
                  Eszközkatalógus
                </a>
                <a href="#" className="gomb gombLight">
                  Bérlés
                </a>
              </div>
            </div>
          </section>

          <section id="mainBody">
            <div className="koszontoCim">
              <h2>Fedezd fel az oldalunkat</h2>
            </div>

            <div className="tileGrid">
              <a href="#" className="tile tileA">
                <div className="tileImg">
                  <img src="images/DSC1285.JPG" />
                </div>
                <div className="tileFelirat">
                  <h3>Eszközkatalógus</h3>
                  <p>
                    Teljes kínálatunk egy helyen, kategóriák és részletes adatok
                    szerint.
                  </p>
                  <span className="tileLink">Megnézem &rarr;</span>
                </div>
              </a>
              <a href="#" className="tile tileB">
                <div className="tileImg">
                  <img src="" />
                </div>
                <div className="tileFelirat">
                  <h3>Galéria</h3>
                  <p>Képek az eszközeinkről és a velük készült munkákról.</p>
                  <span className="tileLink">Megnézem &rarr;</span>
                </div>
              </a>
            </div>

            <div className="feature">
              <div className="featureImg"></div>
              <div className="featureText">
                <p className="kisSzoveg">Bérlés</p>
                <h2>Három lépésben a kezedben az eszköz.</h2>
                <ol className="lepesek">
                  <li>
                    <strong>Válassz</strong> a katalógusból.
                  </li>
                  <li>
                    <strong>Foglald le</strong> a kívánt időszakra.
                  </li>
                  <li>
                    <strong>Vedd át</strong> az eszközt, és kezdheted a munkát.
                  </li>
                </ol>
                <a href="#" className="gomb gombDark">
                  Bérlés indítása
                </a>
              </div>
            </div>
          </section>

          <section id="gyik">
            <div className="koszontoCim">
              <p className="kisSzoveg">Gyakori kérdések</p>
              <h2>Amit érdemes tudni bérlés előtt</h2>
            </div>

            <div className="gyikLista">
              <details className="gyikElem" name="gyik">
                <summary>Kell kauciót fizetnem?</summary>
                <p>
                  Igen, az eszköz értékétől függően kauciót kérünk, amit
                  sérülésmentes visszahozatal esetén azonnal visszaadunk. A
                  pontos összeget az eszköz adatlapján és a foglalás
                  összegzésében is látod.
                </p>
              </details>

              <details className="gyikElem" name="gyik">
                <summary>Hogyan történik az átvétel és a szállítás?</summary>
                <p>
                  Az eszközöket személyesen átveheted nálunk, vagy kérhetsz
                  házhoz szállítást is. A szállítás díja a távolságtól függ, ezt
                  a rendelés lezárása előtt megmutatjuk.
                </p>
              </details>

              <details className="gyikElem" name="gyik">
                <summary>
                  Mi történik, ha később hozom vissza az eszközt?
                </summary>
                <p>
                  Ha tudod, hogy csúszni fogsz, szólj időben, és ha az eszköz
                  szabad, meghosszabbítjuk a bérlést. Szó nélküli késésnél a
                  további napokat a napi bérleti díj szerint számoljuk el.
                </p>
              </details>

              <details className="gyikElem" name="gyik">
                <summary>
                  Mit tegyek, ha az eszköz megsérül vagy meghibásodik?
                </summary>
                <p>
                  Ne próbáld meg saját magad megjavítani, hanem jelezd nekünk
                  minél hamarabb telefonon vagy e-mailben. Normál használat
                  közben fellépő hibáért nem terhelünk, a rongálódás költségét a
                  kauciós és biztosítási feltételek szerint rendezzük.
                </p>
              </details>

              <details className="gyikElem" name="gyik">
                <summary>Lemondhatom a foglalást?</summary>
                <p>
                  Igen. Az átvétel előtt legalább 48 órával ingyenesen
                  lemondhatod, később a lemondási feltételek szerint számolunk
                  fel díjat.
                </p>
              </details>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
