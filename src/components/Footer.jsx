// src/components/Footer.jsx
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      className="bg-gray-900 text-gray-300 py-8 mt-16 text-center"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <p className="mb-3">&copy; {new Date().getFullYear()} BookVerse</p>

      <div className="space-x-6">
        <Link to="/privacy" className="hover:text-white transition">Privacy Policy</Link>
        <Link to="/terms" className="hover:text-white transition">Terms of Service</Link>
        <Link to="/contact" className="hover:text-white transition">Contact</Link>
      </div>
    </motion.footer>
  );
}
