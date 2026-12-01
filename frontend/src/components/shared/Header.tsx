import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../utils/auth";
import "./css/header.css";

function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const NavSys = {
    user: {
      btn: "Logout",
      links: [
        { name: "Home", path: "/" },
        { name: "Game", path: "/game" },
      ],
    },
    admin: {
      btn: "Logout",
      links: [{ name: "Dashboard", path: "/dashboard" }],
    },

    notLoggedIn: { btn: "Login", links: [{ name: "Home", path: "/" }] },
  };
  console.log(
    "THE USERS ACTION BTN: ",
    user == null ? NavSys.notLoggedIn.links : NavSys[user?.role].links,
  );
  return (
    <header>
      <img src="/logo.svg" className="logoIMG" />

      {/** NAVIGATION */}
      <div className="NavSection">
        {user == null
          ? NavSys.notLoggedIn.links.map((l, i) => (
              <Link to={l.path} className="menu-link" key={i}>
                {l.name}
              </Link>
            ))
          : NavSys[user?.role].links.map((l, i) => (
              <Link to={l.path} className="menu-link" key={i}>
                {l.name}
              </Link>
            ))}
      </div>

      {/** ACTION BUTTON */}
      <button
        type="button"
        className="NavBtn"
        onClick={() => {
          if (user == null) {
            navigate("/login");
          } else {
            logout();
          }
        }}
      >
        {user == null ? NavSys.notLoggedIn.btn : NavSys[user.role].btn}
      </button>
    </header>
  );
}

export default Header;
