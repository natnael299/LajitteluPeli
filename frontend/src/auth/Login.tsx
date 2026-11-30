import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [userInfo, setUserInfo] = useState({
    email: "",
    password: "",
  });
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

      <button type="submit">SIGN IN</button>

      <div className="footer">
        Don't have an account? <Link to="/reg">Sign up</Link>
      </div>
    </div>
  );
}

export default Login;
