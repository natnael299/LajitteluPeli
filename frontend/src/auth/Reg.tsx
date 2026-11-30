import { useState } from "react";
import { Link } from "react-router-dom";

function Reg() {
  const [userInfo, setUserInfo] = useState({
    username: "",
    email: "",
    password: "",
  });

  return (
    <div className="login-container">
      <h1>LOGIN</h1>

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

      <button type="submit">SIGN UP</button>

      <div className="footer">
        Alredy have an account? <Link to="/login">Sign in</Link>
      </div>
    </div>
  );
}

export default Reg;
