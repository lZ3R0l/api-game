import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const storedUser = localStorage.getItem("username");
    const storedPass = localStorage.getItem("password");
    if (username === storedUser && password === storedPass) {
      setMsg("Login successful! Redirecting...");
      setTimeout(() => navigate("/game"), 1000);
    } else {
      setMsg("Invalid username or password.");
    }
  };

  return (
    <div className="api-center">
      <div className="nationality-box">
        <h2>Login</h2>
        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 12, width: "100%" }}>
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
          <button type="submit">Login</button>
        </form>
        {msg && <p style={{ marginTop: 12, color: "#222" }}>{msg}</p>}
        <button style={{ marginTop: 8 }} onClick={() => navigate("/register")}>Go to Register</button>
      </div>
    </div>
  );
}