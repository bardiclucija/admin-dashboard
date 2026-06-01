import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './login.css'
import '../../index.css'
import logoGreen from '../../assets/logo_green.png'
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function Login({ setIsAuth }) {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const response = await new Promise((resolve) =>
      setTimeout(() => resolve({ status: 200 }), 1000)
    );

    if (username === "admin" && password === "123456") {
      if (response.status === 200) {
        localStorage.setItem("token", "fake-token");
        setIsAuth(true);
        navigate("/home");
      }
    } else if (username === "" && password === "") {
      setError("Please enter username and password");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="login-page">
      <div className="login-left">

        <form className="login-form" onSubmit={handleLogin}>
          <div className="login-logo">
            <img src={logoGreen} alt="Black logo" />
            <h1>User Login</h1>
          </div>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <button className="btn" type="submit">
            Login
          </button>

          {error && <p className="error">{error}</p>}
          
          <p className="forgot">Forgot your password?</p>
        </form>
      </div>

    <div className="login-right">
      <div className="overlay">
        <h1>Welcome back.</h1>
        <p>Make your changes here.</p>
      </div>
    </div>
  </div>
  );
}