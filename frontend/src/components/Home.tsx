import { useNavigate } from "react-router-dom";
import "../css/home.css";
import { useAuth } from "../utils/auth";

function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const instructions = [
    {
      title: "Valitse aihealue",
      description: "Valitse harjoiteltava aihealue ja aloita lajittelu.",
    },
    {
      title: "Valitse pelin pituus",
      description: "Päätä, kuinka monta esinettä haluat lajitella.",
    },
    {
      title: "Lajittele esineet",
      description: "Valitse jokaiselle esineelle oikea jäteastia.",
    },
    {
      title: "Katso tuloksesi",
      description: "Näe pisteesi ja opi vastauksista.",
    },
  ];

  const buttonText = !user
    ? "Kirjaudu ja pelaa"
    : user.role === "admin"
      ? "Avaa hallintapaneeli"
      : "Aloita pelaaminen";

  return (
    <div className="homePage">
      <section className="homeHero">
        <div className="homeCopy">
          <p className="homeEyebrow">KIERRÄTYSPELI OPISKELIJOILLE</p>
          <h1>Lajittelu kuuluu kaikille.</h1>
          <p className="homeIntro">
            Lajittele arjen jätteet oikein ja opi kierrättämään hauskasti
            Kierrätysmestarin kanssa.
          </p>
          <button
            type="button"
            className="homeCta"
            onClick={() => {
              if (!user) {
                navigate("/login");
              } else if (user.role === "admin") {
                navigate("/dashboard");
              } else {
                navigate("/gameType");
              }
            }}
          >
            {buttonText}
            <span aria-hidden="true">→</span>
          </button>
        </div>
        <div className="homeVisual">
          <img
            src="/hero.png"
            className="homeImage"
            width="1729"
            height="768"
            alt="Värikkäitä kierrätysastioita ja lajiteltavia esineitä"
          />
        </div>
      </section>

      <section className="homeHowTo" aria-labelledby="how-to-heading">
        <div className="homeSectionHeading">
          <p className="homeEyebrow">NELJÄ HELPPOA VAIHETTA</p>
          <h2 id="how-to-heading">Näin pelaat</h2>
        </div>
        <ol className="homeSteps">
          {instructions.map((step, index) => (
            <li className="homeStep" key={step.title}>
              <span className="homeStepNumber">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

export default Home;
