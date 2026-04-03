import { useState } from "react";
import { loginUser } from "../services/api";
import { useNavigate } from "react-router-dom";

function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await loginUser({ email, password });

      // 🔍 ensure data exists
      if (!res || !res.data) {
        alert("Login failed: no data returned");
        return;
      }

      // ✅ save user
      localStorage.setItem("user", JSON.stringify(res.data));

      // ✅ safe call
      if (typeof setUser === "function") {
        setUser(res.data);
      }

      alert("Login successful!");

      // redirect to home (safer than dashboard)
      navigate("/");

    } catch (err) {
      console.error(err);
      alert("Invalid login");
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;