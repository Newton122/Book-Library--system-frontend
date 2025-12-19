import ChatBox from "../components/ChatBox";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, Bell, MessageCircle, User } from "lucide-react";

export default function StudentDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 bg-gradient-to-br from-gray-900 via-purple-900 to-gray-800 min-h-screen text-white"
    >
      {/* Header */}
      <header className="mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight">
          🎓 Student Dashboard
        </h1>
        <p className="text-gray-300 mt-2">
          Welcome back! Access your resources, connect with your librarian, and
          manage your learning journey.
        </p>
      </header>

      {/* Stats */}
      <section className="grid md:grid-cols-3 gap-6 mb-12">
        <motion.div whileHover={{ scale: 1.05 }} className="bg-gray-800 p-6 rounded-xl shadow-lg">
          <BookOpen className="text-blue-400 w-8 h-8 mb-3" />
          <h3 className="text-lg font-semibold">Borrowed Books</h3>
          <p className="text-2xl font-bold">5</p>
        </motion.div>
        <motion.div whileHover={{ scale: 1.05 }} className="bg-gray-800 p-6 rounded-xl shadow-lg">
          <Bell className="text-yellow-400 w-8 h-8 mb-3" />
          <h3 className="text-lg font-semibold">Notifications</h3>
          <p className="text-2xl font-bold">3</p>
        </motion.div>
        <motion.div whileHover={{ scale: 1.05 }} className="bg-gray-800 p-6 rounded-xl shadow-lg">
          <MessageCircle className="text-green-400 w-8 h-8 mb-3" />
          <h3 className="text-lg font-semibold">Active Chats</h3>
          <p className="text-2xl font-bold">2</p>
        </motion.div>
      </section>

      {/* Chat Section */}
      <section className="bg-gray-800 p-6 rounded-2xl shadow-lg mb-12">
        <h2 className="text-2xl font-bold mb-4">💬 Chat with Librarian</h2>
        <div className="border border-gray-700 rounded-xl overflow-hidden">
          <ChatBox user="student" />
        </div>
      </section>

      {/* Quick Links */}
      <section className="grid md:grid-cols-3 gap-6">
        <Link
          to="/library"
          className="bg-indigo-600 hover:bg-indigo-700 p-6 rounded-xl text-center font-semibold shadow-md transition"
        >
          📚 Go to Library
        </Link>
        <Link
          to="/assignments"
          className="bg-green-500 hover:bg-green-600 p-6 rounded-xl text-center font-semibold shadow-md transition"
        >
          📝 Assignments
        </Link>
        <Link
          to="/profile"
          className="bg-yellow-500 hover:bg-yellow-600 p-6 rounded-xl text-center font-semibold shadow-md transition"
        >
          👤 Profile
        </Link>
      </section>
    </motion.div>
  );
}
