import { useState } from "react";
import { loginUser, registerUser } from "../services/authService";

function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [message, setMessage] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await registerUser({ email, password, role });
      setMessage("✅ Signup successful, please login!");
    } catch (error) {
      setMessage("❌ " + (error.response?.data || "Signup failed"));
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const user = await loginUser({ email, password });
      localStorage.setItem("user", JSON.stringify(user));
      setMessage("✅ Logged in successfully!");
    } catch (error) {
      setMessage("❌ " + (error.response?.data || "Login failed"));
    }
  };

  return (
    <div>
      <h2>Auth</h2>
      <form onSubmit={handleLogin}>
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
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="student">Student</option>
          <option value="admin">Admin</option>
        </select>
        <div>
          <button type="submit">Login</button>
          <button type="button" onClick={handleSignup}>Signup</button>
        </div>
      </form>
      <p>{message}</p>
    </div>
  );
}

export default Auth;
