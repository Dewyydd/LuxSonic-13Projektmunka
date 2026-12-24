import { Link } from "react-router-dom";
import { FaApple, FaFacebookF, FaGoogle, FaMicrosoft } from "react-icons/fa";
import "../App.css";
import "./Login.css";

const providers = [
  { name: "Apple", Icon: FaApple },
  { name: "Google", Icon: FaGoogle },
  { name: "Facebook", Icon: FaFacebookF },
  { name: "Microsoft", Icon: FaMicrosoft },
];

// name = column in the Ugyfel table
const fields = [
  {
    name: "Vezeteknev",
    label: "Vezetéknév",
    autoComplete: "family-name",
    pattern: ".*\\S.*",
    error: "Add meg a vezetékneved",
  },
  {
    name: "Keresztnev",
    label: "Keresztnév",
    autoComplete: "given-name",
    pattern: ".*\\S.*",
    error: "Add meg a keresztneved",
  },
  {
    name: "Email",
    label: "E-mail cím",
    type: "email",
    autoComplete: "email",
    error: "Adj meg egy érvényes e-mail címet",
  },
  {
    name: "Telefonszam",
    label: "Telefonszám",
    type: "tel",
    autoComplete: "tel",
    pattern: "\\+?[0-9 \\-]{7,20}",
    error: "Adj meg egy érvényes telefonszámot, pl. +36 30 123 4567",
  },
  {
    name: "Jelszo",
    label: "Jelszó",
    type: "password",
    autoComplete: "new-password",
    minLength: 8,
    error: "A jelszó legalább 8 karakter legyen",
  },
  {
    name: "JelszoUjra",
    label: "Jelszó újra",
    type: "password",
    autoComplete: "new-password",
    error: "A két jelszó nem egyezik",
  },
];

function checkPasswords(e) {
  const { Jelszo, JelszoUjra } = e.currentTarget.elements;
  JelszoUjra.setCustomValidity(
    Jelszo.value === JelszoUjra.value ? "" : "A két jelszó nem egyezik",
  );
}

function Register() {
  return (
    <main className="LoginMain">
      <section className="LoginColumn">
        <h1>Regisztráció</h1>
        <p>Hozd létre a fiókodat</p>

        {/* shortcut: nothing is sent yet, POST the data here once there is a backend */}
        <form
          className="LoginForm"
          onInput={checkPasswords}
          onSubmit={(e) => e.preventDefault()}
        >
          {fields.map(({ label, error, ...input }) => (
            <div key={input.name}>
              <input
                {...input}
                placeholder={`${label} (kötelező)`}
                aria-label={label}
                maxLength={255}
                onInvalid={(e) => e.preventDefault()}
                required
              />
              <span className="LoginError">{error}</span>
            </div>
          ))}

          <p className="LoginLegal">
            Az oldalt a reCAPTCHA védi, a Google{" "}
            <a href="https://policies.google.com/privacy">
              adatvédelmi irányelvei
            </a>{" "}
            és <a href="https://policies.google.com/terms">feltételei</a>{" "}
            érvényesek.
          </p>

          <button type="submit" className="gomb LoginSubmit">
            Fiók létrehozása
          </button>
        </form>

        <p>vagy regisztrálj más szolgáltatással</p>
        <div className="LoginSocial">
          {providers.map(({ name, Icon }) => (
            <button
              key={name}
              type="button"
              className="gomb gombLight"
              aria-label={`Folytatás ${name}-fiókkal`}
              title={name}
            >
              <Icon aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>

      <section className="LoginColumn">
        <h2>Van már fiókod?</h2>
        <p>Jelentkezz be, és folytasd ott, ahol abbahagytad.</p>
        <Link to="/login" className="gomb gombLight">
          Bejelentkezés
        </Link>
      </section>
    </main>
  );
}

export default Register;
