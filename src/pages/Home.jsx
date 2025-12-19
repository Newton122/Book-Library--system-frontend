import { motion } from "framer-motion";
import { BookOpen, ChevronDown, Play } from "lucide-react";
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import PageWrapper from "../components/PageWrapper";
import axios from "axios";


export default function Home() {

    const [popularBooks, setPopularBooks] = useState([]);

  useEffect(() => {
    // Fetch top books (subject: fantasy)
    const fetchBooks = async () => {
      try {
        const res = await axios.get(
          "https://openlibrary.org/subjects/fantasy.json?limit=6"
        );
        setPopularBooks(res.data.works);
      } catch (err) {
        console.error("Error fetching books:", err);
      }
    };

    fetchBooks();
  }, []);

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };



  return (
    <div className="w-full font-serif">
      {/* 🌟 Hero Section */}
      <section className="relative h-[70vh] flex flex-col items-center justify-center text-center bg-gradient-to-r from-blue-300 to-green-700 text-white">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-extrabold mb-6 font-arial"
        >
          Welcome to <span className="text-yellow-300">BookVerse</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-base md:text-xl max-w-2xl"
        >
          Discover, Read, and Manage your library like never before 📚
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-6 flex space-x-3"
        >
          <a
            href="/library"
            className="px-4 py-2 bg-yellow-400 text-black rounded-full font-semibold hover:bg-yellow-300 transition"
          >
            Explore Library
          </a>
          <a
            href="#video"
            className="px-4 py-2 border border-white rounded-full flex items-center space-x-2 hover:bg-white hover:text-black transition"
          >
            <Play size={18} />
            <span>Watch Demo</span>
          </a>
        </motion.div>

        {/* Dropdown Navigation */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="absolute bottom-4 flex items-center space-x-2 cursor-pointer"
        >
          <span>⬇️⬇️</span>
          <ChevronDown className="animate-bounce" />
        </motion.div>
      </section>

      {/* 🎥 Video Section */}
      <section
        id="video"
        className="py-12 px-4 md:px-12 bg-gray-100 text-center"
      >
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-3xl font-bold mb-6 font-arial"
        >
          See How It Works 🎥
        </motion.h2>
        <div className="relative w-full max-w-4xl mx-auto">
          <div className="aspect-video bg-black rounded-xl flex items-center justify-center text-white">
            <p>Video  – demo</p>
          </div>
        </div>
      </section>

      {/* 📚 Features Section */}
      <section className="py-12 px-4 md:px-12 bg-white">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-3xl font-bold text-center mb-8 font-arial"
        >
          Why Choose <span className="text-blue-600">BookVerse</span>?
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: <BookOpen size={28} />,
              title: "Huge Collection",
              desc: "Thousands of books across all genres at your fingertips.",
            },
            {
              icon: <Play size={28} />,
              title: "Interactive Experience",
              desc: "Seamless reading and browsing with a modern UI.",
            },
            {
              icon: <ChevronDown size={28} />,
              title: "Easy Management",
              desc: "Add, save, or remove books effortlessly.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-4 rounded-xl shadow-sm bg-gray-50 text-center"
            >
              <div className="flex justify-center mb-4 text-blue-600">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2 font-arial">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <PageWrapper>
      <div className="p-4 py-6">
        {/* Hero Section */}
        <div className="flex flex-wrap justify-center gap-6">
        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          className="bg-white shadow-md rounded-xl p-4 text-center hover:scale-105 transition">
            <div className="w-20 h-20 mx-auto rounded-full bg-blue-100 flex place-items-stretch justify-center">
            <span className="text-2xl">📖</span>
          </div>
          <h3 className="mt-4 text-lg font-semibold font-arial">Browse Books</h3>
          <p className="text-gray-600 mt-2 text-sm">Explore and manage your favorite titles.</p>
        </motion.div>

        {/* Card 2 */}
        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          className="bg-white shadow-md rounded-xl p-4 text-center hover:scale-105 transition">
            <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center">
            <span className="text-2xl">⭐</span>
          </div>
          <h3 className="mt-4 text-lg font-semibold font-arial">Your Levels</h3>
          <p className="text-gray-600 mt-2 text-sm">Track your reading progress and levels.</p>
        </motion.div>

        {/* Card 3 */}
        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          className="bg-white shadow-md rounded-xl p-4 text-center hover:scale-105 transition">
            <div className="w-20 h-20 mx-auto rounded-full bg-purple-100 flex items-center justify-center">
            <span className="text-2xl">📊</span>
          </div>
          <h3 className="mt-4 text-lg font-semibold font-arial">Statistics</h3>
          <p className="text-gray-600 mt-2 text-sm">See how much you have read so far.</p>
        </motion.div>
        </div>

        {/* Popular Books */}
        <section className="p-6 bg-gray-50">
          <h2 className="text-xl font-semibold text-gray-800 mb-6 font-arial">Most Popular Books</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {popularBooks.map((book, index) => (
              <div
                key={book.key || book.cover_id || index} // Ensure unique key
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-4 flex flex-col items-center"
              >
                <img
                  src={
                    book.cover_id
                      ? `https://covers.openlibrary.org/b/id/${book.cover_id}-M.jpg`
                      : "https://via.placeholder.com/150x200?text=No+Cover"
                  }
                  alt={book.title}
                  className="w-28 h-40 object-cover rounded-lg mb-3"
                />
                <h3 className="text-base font-bold font-arial">{book.title}</h3>
                <p className="text-gray-500 text-xs">
                  {book.authors && book.authors.length > 0
                    ? book.authors.map((author) => author.name).join(", ")
                    : "Unknown Author"}
                </p>
              </div>
            ))}
          </div>

          {/* View More Button */}
          <div className="text-center mt-8">
            <Link
              to="/library"
              className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
            >
              View More →
            </Link>
          </div>
        </section>
      </div>
    </PageWrapper>

      
    </div>
  );
}
