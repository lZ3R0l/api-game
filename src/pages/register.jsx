import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const validate = () => {
    if (username.length < 3) return "Username must be at least 3 characters.";
    if (password.length < 8) return "Password must be at least 8 characters.";
    if (!/[!@#$%^&*]/.test(password)) return "Password must contain a symbol.";
    return "";
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const error = validate();
    if (error) {
      setMsg(error);
      return;
    }
    localStorage.setItem("username", username);
    localStorage.setItem("password", password);
    setMsg("Registration successful! Redirecting to login...");
    setTimeout(() => navigate("/login"), 1200);
  };

  return (
    <div className="api-center">
      <div className="nationality-box">
        <h2>Register</h2>
        <ul style={{ textAlign: "left", marginBottom: 16, color: "#222" }}>
          <li>Username must be at least 3 characters</li>
          <li>Password must be at least 8 characters</li>
          <li>Password must contain a symbol (!@#$%^&amp;*)</li>
        </ul>
        <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: 12, width: "100%" }}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          <button type="submit">Register</button>
        </form>
        {msg && <p style={{ marginTop: 12, color: "#222" }}>{msg}</p>}
        <button style={{ marginTop: 8 }} onClick={() => navigate("/login")}>Go to Login</button>
      </div>
    </div>
  );
}