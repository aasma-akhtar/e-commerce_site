import { useState } from "react";

function Login({ setIsLoggedIn }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="loginPage">
      <div className="loginCard">
        <h1 className="loginTitle">🛍️ ShopSphere</h1>
        <p className="loginSubtitle">Welcome back! Please login</p>

        <input
          type="text"
          placeholder="Username"
          className="loginInput"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="loginInput"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="loginBtn"
          onClick={() => setIsLoggedIn(true)}
        >
          Login
        </button>

        <p className="loginFooter">
          Don’t have an account? <span>Sign up</span>
        </p>
      </div>
    </div>
  );
}

export default Login;