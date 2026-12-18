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

function Login() {
  return (
    <main className="LoginMain">
      <section className="LoginColumn">
        <h1>Bejelentkezés</h1>
        <p>Jelentkezz be a fiókod eléréséhez</p>

        <form className="LoginForm" onSubmit={(e) => e.preventDefault()}>
          <div>
            <input
              type="email"
              placeholder="E-mail cím (kötelező)"
              aria-label="E-mail cím"
              autoComplete="email"
              onInvalid={(e) => e.preventDefault()}
              required
            />
            <span className="LoginError">
              Adj meg egy érvényes e-mail címet
            </span>
          </div>
          <div>
            <input
              type="password"
              placeholder="Jelszó (kötelező)"
              aria-label="Jelszó"
              autoComplete="current-password"
              onInvalid={(e) => e.preventDefault()}
              required
            />
            <span className="LoginError">A jelszó megadása kötelező</span>
          </div>

          <div className="LoginOptions">
            <label>
              <input type="checkbox" /> Emlékezz rám
            </label>
            <a href="#">Elfelejtetted a jelszavad?</a>
          </div>

          <p className="LoginLegal">
            Az oldalt a reCAPTCHA védi, a Google{" "}
            <a href="https://policies.google.com/privacy">
              adatvédelmi irányelvei
            </a>{" "}
            és <a href="https://policies.google.com/terms">feltételei</a>{" "}
            érvényesek.
          </p>

          <button type="submit" className="gomb LoginSubmit">
            Bejelentkezés
          </button>
        </form>

        <p>vagy jelentkezz be más szolgáltatással</p>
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
        <h2>Új vagy a LuxSonicnál?</h2>
        <p>A fiókoddal:</p>
        <ul className="LoginBenefits">
          <li>Lefoglalhatod és kezelheted a bérléseidet.</li>
          <li>Kezelheted a személyes adataidat és az előzményeidet.</li>
          <li>Hozzáférsz az exkluzív kedvezményekhez.</li>
        </ul>
        <Link to="/register" className="gomb gombLight">
          Fiók létrehozása
        </Link>
      </section>
    </main>
  );
}

export default Login;
