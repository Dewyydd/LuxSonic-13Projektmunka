import { useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";
import "./Login.css";
import "./Profil.css";

// shortcut: sample data, load the logged-in user and their orders once there is a backend
// keys = columns in the Ugyfel and Rendeles tables, Eszkozok = names joined through Rendeles_Eszkoz
const sampleOrders = [
  {
    Rendeles_id: 2,
    Kezd_datum: "2027-01-15",
    Zaro_datum: "2027-01-17",
    Allapot: "Feldolgozás alatt",
    Szakember: true,
    Helyszin: "Budapest, Minta utca 1.",
    Megjegyzes: "A szállítást délelőtt kérem.",
    Eszkozok: ["JBL EON715 aktív PA hangfal", "Allen & Heath Qu-16 digitális keverő"],
  },
  {
    Rendeles_id: 1,
    Kezd_datum: "2026-11-20",
    Zaro_datum: "2026-11-21",
    Allapot: "Lezárva",
    Szakember: false,
    Helyszin: "Személyes átvétel",
    Megjegyzes: "",
    Eszkozok: ["Shure SM58-LCE dinamikus énekmikrofon"],
  },
];

// turns 2027-01-15 into 2027. 01. 15.
function formatDate(date) {
  const parts = date.split("-");
  const year = parts[0];
  const month = parts[1];
  const day = parts[2];
  return year + ". " + month + ". " + day + ".";
}

function Profil() {
  // the saved data
  const [vezeteknev, setVezeteknev] = useState("Minta");
  const [keresztnev, setKeresztnev] = useState("Márta");
  const [email, setEmail] = useState("minta.marta@example.com");
  const [telefonszam, setTelefonszam] = useState("+36 30 123 4567");

  // what is typed into the form
  const [ujVezeteknev, setUjVezeteknev] = useState("");
  const [ujKeresztnev, setUjKeresztnev] = useState("");
  const [ujEmail, setUjEmail] = useState("");
  const [ujTelefonszam, setUjTelefonszam] = useState("");

  const [editing, setEditing] = useState(false);

  function startEditing() {
    // fill the form with the saved data
    setUjVezeteknev(vezeteknev);
    setUjKeresztnev(keresztnev);
    setUjEmail(email);
    setUjTelefonszam(telefonszam);
    setEditing(true);
  }

  function cancelEditing() {
    setEditing(false);
  }

  function save(e) {
    // stop the page from reloading
    e.preventDefault();
    setVezeteknev(ujVezeteknev.trim());
    setKeresztnev(ujKeresztnev.trim());
    setEmail(ujEmail.trim());
    setTelefonszam(ujTelefonszam.trim());
    setEditing(false);
  }

  // hides the browser's own error popup, we show our own text
  function hidePopup(e) {
    e.preventDefault();
  }

  return (
    <main className="LoginMain ProfilMain">
      <section className="LoginColumn">
        <h1>Rendeléseim</h1>

        {sampleOrders.length === 0 ? (
          <div>
            <p>Még nincs rendelésed.</p>
            <Link to="/katalogus" className="gomb gombLight">
              Katalógus
            </Link>
          </div>
        ) : (
          <ul className="OrderList">
            {sampleOrders.map((order) => {
              let szakemberText = "nem kérek";
              if (order.Szakember === true) {
                szakemberText = "kérek";
              }

              return (
                <li key={order.Rendeles_id} className="OrderItem">
                  <div className="OrderTop">
                    <h2>Rendelés #{order.Rendeles_id}</h2>
                    <span className="OrderStatus">{order.Allapot}</span>
                  </div>
                  <p className="OrderDate">
                    {formatDate(order.Kezd_datum)} – {formatDate(order.Zaro_datum)}
                  </p>
                  <ul className="OrderDevices">
                    {order.Eszkozok.map((device) => (
                      <li key={device}>{device}</li>
                    ))}
                  </ul>
                  <p className="OrderMeta">Helyszín: {order.Helyszin}</p>
                  <p className="OrderMeta">Szakember: {szakemberText}</p>
                  {order.Megjegyzes !== "" && (
                    <p className="OrderMeta">Megjegyzés: {order.Megjegyzes}</p>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="LoginColumn">
        <h2>Adataim</h2>

        {editing === true && (
          <form className="LoginForm" onSubmit={save}>
            <div>
              <label>
                <span className="kisSzoveg">Vezetéknév</span>
                <input
                  name="Vezeteknev"
                  autoComplete="family-name"
                  pattern=".*\S.*"
                  value={ujVezeteknev}
                  onChange={(e) => setUjVezeteknev(e.target.value)}
                  onInvalid={hidePopup}
                  maxLength={255}
                  required
                />
                <span className="LoginError">Add meg a vezetékneved</span>
              </label>
            </div>
            <div>
              <label>
                <span className="kisSzoveg">Keresztnév</span>
                <input
                  name="Keresztnev"
                  autoComplete="given-name"
                  pattern=".*\S.*"
                  value={ujKeresztnev}
                  onChange={(e) => setUjKeresztnev(e.target.value)}
                  onInvalid={hidePopup}
                  maxLength={255}
                  required
                />
                <span className="LoginError">Add meg a keresztneved</span>
              </label>
            </div>
            <div>
              <label>
                <span className="kisSzoveg">E-mail cím</span>
                <input
                  name="Email"
                  type="email"
                  autoComplete="email"
                  value={ujEmail}
                  onChange={(e) => setUjEmail(e.target.value)}
                  onInvalid={hidePopup}
                  maxLength={255}
                  required
                />
                <span className="LoginError">Adj meg egy érvényes e-mail címet</span>
              </label>
            </div>
            <div>
              <label>
                <span className="kisSzoveg">Telefonszám</span>
                <input
                  name="Telefonszam"
                  type="tel"
                  autoComplete="tel"
                  pattern="\+?[0-9 \-]{7,20}"
                  value={ujTelefonszam}
                  onChange={(e) => setUjTelefonszam(e.target.value)}
                  onInvalid={hidePopup}
                  maxLength={255}
                  required
                />
                <span className="LoginError">
                  Adj meg egy érvényes telefonszámot, pl. +36 30 123 4567
                </span>
              </label>
            </div>
            <div className="ProfilButtons">
              <button type="submit" className="gomb LoginSubmit">
                Mentés
              </button>
              <button type="button" className="gomb gombLight" onClick={cancelEditing}>
                Mégse
              </button>
            </div>
          </form>
        )}

        {editing === false && (
          <div>
            <dl className="ProfilData">
              <div>
                <dt className="kisSzoveg">Vezetéknév</dt>
                <dd>{vezeteknev}</dd>
              </div>
              <div>
                <dt className="kisSzoveg">Keresztnév</dt>
                <dd>{keresztnev}</dd>
              </div>
              <div>
                <dt className="kisSzoveg">E-mail cím</dt>
                <dd>{email}</dd>
              </div>
              <div>
                <dt className="kisSzoveg">Telefonszám</dt>
                <dd>{telefonszam}</dd>
              </div>
            </dl>
            <button type="button" className="gomb gombLight" onClick={startEditing}>
              Adatok szerkesztése
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default Profil;