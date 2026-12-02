import { useNavigate } from "react-router-dom";
import "../css/home.css";
import { useAuth } from "../utils/auth";

function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const instructions = [
    "Miten pelataan",
    "1. Valitse aihealue",
    "2. Valitse pelin pituus",
    "3. Valitse jokaiselle esineelle astia",
    "4. Tallenna tuloksesi",
  ];
  return (
    <main className="main">
      <section className="section banner-section">
        <div className="container banner-column">
          <img
            src="/hero.png"
            className="banner-image"
            width="480"
            height="580"
            alt="banner image"
          />
          <div className="banner-inner">
            <h1 className="title">Lajittelu Pelli opiskelijiolle</h1>
            <p className="text-base">
              Lajittele arjen jätteet oikein ja opi kierrättämään hauskasti
              Kierrätysmestarin avulla!
            </p>
            <button
              type="button"
              className="btn"
              onClick={() => {
                if (!user) {
                  navigate("/login");
                } else if (user?.role == "admin") {
                  navigate("/dashboard");
                } else {
                  navigate("/gameType");
                }
              }}
            >
              Aloitta Pelaamista
            </button>
          </div>
          <ul>
            {instructions.map((inst, index) => (
              <li key={index}>{inst}</li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

export default Home;
