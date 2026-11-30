import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { AuthUserInfo } from "../utils/types";
import { useAuth } from "../utils/auth";
import "../css/auth.css";

function Login() {
  const [userInfo, setUserInfo] = useState<AuthUserInfo>({
    email: "",
    password: "",
  });

  const [err, setErr] = useState<string | null>(null);
  const { login, user, setUser } = useAuth();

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
      <h1>LOGIN</h1>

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
        onClick={() => login(userInfo, setErr)}
      >
        SIGN IN
      </button>
      {err && <p>{err}</p>}
      <div className="footer">
        Don't have an account? <Link to="/reg">Sign up</Link>
      </div>
    </div>
  );
}

export default Login;
