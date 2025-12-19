import axios from "axios";

// Allow overriding the backend URL via Vite env `VITE_API_URL`.
// Example: VITE_API_URL="http://localhost:3000/api/auth" npm run dev
const API_URL = (import.meta?.env?.VITE_API_URL) || "http://localhost:8080/api/auth";

// ✅ Login user
export const loginUser = async (credentials) => {
  try {
    const response = await axios.post(`${API_URL}/login`, credentials, {
      withCredentials: true, // store session cookie
    });
    return response.data;
  } catch (err) {
    console.error("Login failed", err);
    throw err;
  }
};

// ✅ Register user
export const registerUser = async (data) => {
  try {
    const response = await axios.post(`${API_URL}/signup`, data, {
      withCredentials: true,
    });
    return response.data;
  } catch (err) {
    console.error("Signup failed", err);
    throw err;
  }
};

// ✅ Get current user (from backend)
export const getCurrentUser = async () => {
  try {
    const response = await axios.get(`${API_URL}/me`, {
      withCredentials: true,
    });
    return response.data;
  } catch (err) {
    return null;
  }
};

// ✅ Logout user (remove session)
export const logoutUser = async () => {
  try {
    await axios.post(`${API_URL}/logout`, {}, { withCredentials: true });
  } catch (err) {
    console.error("Logout failed", err);
  }
};
