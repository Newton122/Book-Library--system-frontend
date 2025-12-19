import React from "react";
import {
  Route,
  BrowserRouter as Router,
  Routes,
  useLocation,
} from "react-router-dom";
import "./index.css";

import { AnimatePresence } from "framer-motion";
import MainLayout from "./Layout/MainLayout";
import Library from "./pages/Library";
import About from "./pages/About";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/SignUp";
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import LibrarianDashboard from "./pages/LibrarianDashboard";
import BookDetail from "./pages/BookDetail";
import Contact from "./pages/Contact";
import StudentList from "./components/Studentlist";
import BookList from "./components/BookList";
import Footer from "./components/Footer";
import ProtectedRoute from "./ProtectetRoute";

const App = () => {
  const location = useLocation();

  return (
    <div className="text-center mt-10">
      <MainLayout />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/library" element={<Library />} />
          <Route path="/books" element={<BookList />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/book/:id" element={<BookDetail />} />
          <Route path="/contact" element={<Contact />} />

          {/* Protected Routes */}
          <Route
            path="/StudentDashboard"
            element={
              <ProtectedRoute role="student">
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/LibrarianDashboard"
            element={
              <ProtectedRoute role="librarian">
                <LibrarianDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/AdminDashboard"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* 404 */}
          <Route
            path="*"
            element={
              <h2 className="p-6 text-red-500">404 Page Not Found</h2>
            }
          />
        </Routes>
      </AnimatePresence>
      <Footer />
    </div>
  );
};

export default App;
