import React, { useState } from "react";

function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [message, setMessage] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();
    // Frontend-only: mock signup
    if (email && password) {
      localStorage.setItem("user", JSON.stringify({ email, password, role }));
      setMessage("✅ Signup successful!");
    } else {
      setMessage("❌ Please fill all fields");
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // Frontend-only: mock login
    if (email && password) {
      localStorage.setItem("user", JSON.stringify({ email, role }));
      setMessage("✅ Logged in successfully!");
    } else {
      setMessage("❌ Invalid credentials");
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
          <button type="submit" aria-label="login">Login</button>
          <button type="button" onClick={handleSignup} aria-label="signup">Signup</button>
        </div>
      </form>
      <p>{message}</p>
    </div>
  );
}

export default Auth;
