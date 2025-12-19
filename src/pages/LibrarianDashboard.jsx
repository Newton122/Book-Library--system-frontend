import ChatBox from "../components/ChatBox";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MessageSquare, Users, BookOpen, FileText } from "lucide-react";

export default function LibrarianDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 bg-gradient-to-br from-gray-900 via-indigo-900 to-gray-800 min-h-screen text-white"
    >
      {/* Header */}
      <header className="mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight">
          📚 Librarian Dashboard
        </h1>
        <p className="text-gray-300 mt-2">
          Manage library chats, support students, and oversee resources.
        </p>
      </header>

      {/* Stats */}
      <section className="grid md:grid-cols-3 gap-6 mb-12">
        <motion.div whileHover={{ scale: 1.05 }} className="bg-gray-800 p-6 rounded-xl shadow-lg">
          <MessageSquare className="text-blue-400 w-8 h-8 mb-3" />
          <h3 className="text-lg font-semibold">Messages</h3>
          <p className="text-2xl font-bold">124</p>
        </motion.div>
        <motion.div whileHover={{ scale: 1.05 }} className="bg-gray-800 p-6 rounded-xl shadow-lg">
          <Users className="text-green-400 w-8 h-8 mb-3" />
          <h3 className="text-lg font-semibold">Students Online</h3>
          <p className="text-2xl font-bold">37</p>
        </motion.div>
        <motion.div whileHover={{ scale: 1.05 }} className="bg-gray-800 p-6 rounded-xl shadow-lg">
          <FileText className="text-yellow-400 w-8 h-8 mb-3" />
          <h3 className="text-lg font-semibold">Pending Requests</h3>
          <p className="text-2xl font-bold">8</p>
        </motion.div>
      </section>

      {/* Chat Section */}
      <section className="bg-gray-800 p-6 rounded-2xl shadow-lg mb-12">
        <h2 className="text-2xl font-bold mb-4">💬 Chat with Students</h2>
        <div className="border border-gray-700 rounded-xl overflow-hidden">
          <ChatBox user="librarian" />
        </div>
      </section>

      {/* Quick Links */}
      <section className="grid md:grid-cols-3 gap-6">
        <Link
          to="/library"
          className="bg-indigo-600 hover:bg-indigo-700 p-6 rounded-xl text-center font-semibold shadow-md transition"
        >
          📖 Go to Library
        </Link>
        <Link
          to="/support"
          className="bg-green-500 hover:bg-green-600 p-6 rounded-xl text-center font-semibold shadow-md transition"
        >
          🧑‍🎓 Student Support
        </Link>
        <Link
          to="/reports"
          className="bg-yellow-500 hover:bg-yellow-600 p-6 rounded-xl text-center font-semibold shadow-md transition"
        >
          📑 Reports
        </Link>
      </section>
    </motion.div>
  );
}
