import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../utils/auth";
import "../css/auth.css";

function Reg() {
  const [userInfo, setUserInfo] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [err, setErr] = useState<string | null>(null);
  const { reg, user, setUser } = useAuth();

  //navigate to a page based on role
  const navigate = useNavigate();
  useEffect(() => {
    if (!user) return;
    if (user?.role == "admin") {
      navigate("/admin", { replace: true });
    }
    if (user?.role == "user") {
      navigate("/gameType", { replace: true });
    }
  }, [user, setUser]);

  return (
    <div className="login-container">
      <h1>REGISTER</h1>

      <div className="input-group">
        <label htmlFor="username">USERNAME</label>
        <input
          type="username"
          id="username"
          placeholder="John Doe"
          value={userInfo.username}
          onChange={(e) =>
            setUserInfo({ ...userInfo, username: e.target.value })
          }
        />
      </div>

      <div className="input-group">
        <label htmlFor="email">EMAIL</label>
        <input
          type="email"
          id="email"
          placeholder="your@email.com"
          value={userInfo.email}
          onChange={(e) => setUserInfo({ ...userInfo, email: e.target.value })}
        />
      </div>

      <div className="input-group">
        <label htmlFor="password">PASSWORD</label>
        <input
          type="password"
          id="password"
          placeholder="••••••••"
          value={userInfo.password}
          onChange={(e) =>
            setUserInfo({ ...userInfo, password: e.target.value })
          }
        />
      </div>

      <button
        className="authBtn"
        type="submit"
        onClick={() => reg(userInfo, setErr)}
      >
        SIGN UP
      </button>
      {err && <p>{err}</p>}
      <div className="footer">
        Alredy have an account? <Link to="/login">Sign in</Link>
      </div>
    </div>
  );
}

export default Reg;
