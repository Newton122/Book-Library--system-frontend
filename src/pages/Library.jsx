import { useState } from "react";
import { motion } from "framer-motion";
import {
  Book,
  Search,
  Filter,
  Globe,
  Calendar,
  Users,
  GraduationCap,
  Newspaper,
  Video,
  Star,
} from "lucide-react";

// Animations
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function Library() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Science",
    "Math",
    "History",
    "Literature",
    "Technology",
    "Languages",
    "Research",
    "Magazines",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900 text-white font-serif text-sm">
      {/* Hero Section */}
      <div
        className="relative bg-cover bg-center h-[50vh] flex items-center justify-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center px-6"
        >
          <motion.h1
            className="text-4xl font-extrabold mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, delay: 0.5 }}
          >
            <span className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
              International School Library
            </span>
          </motion.h1>
          <motion.p
            className="text-base max-w-3xl mx-auto text-gray-300"
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 1, delay: 1 }}
          >
            A gateway to <strong>global knowledge</strong> resources and
            learning experiences. Discover, research and grow with access to
            thousands of curated materials and worldwide information networks.
          </motion.p>
        </motion.div>
      </div>

      {/* Search & Filters */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.8, delay: 0.3 }}
        className="max-w-6xl mx-auto py-6 px-4"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Search */}
          <div className="flex items-center bg-white/10 rounded-lg px-4 py-2 w-full md:w-1/2">
            <Search className="text-gray-300 mr-2" />
            <input
              type="text"
              placeholder="Search books, journals, authors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent w-full outline-none text-white placeholder-gray-400"
            />
          </div>

          {/* Category Dropdown */}
          <div className="relative w-full md:w-1/4">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-white/10 text-white px-4 py-2 rounded-lg appearance-none focus:ring-2 focus:ring-yellow-400"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat} className="text-black">
                  {cat}
                </option>
              ))}
            </select>
            <Filter className="absolute right-3 top-3 text-gray-300" />
          </div>
        </div>
      </motion.div>

      {/* Featured Section */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <motion.h2
          className="text-2xl font-bold mb-8 text-center"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.8 }}
        >
           Featured Collections
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {["Science Hub", "Global Research", "Digital Journals"].map(
            (title, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="bg-white/10 rounded-lg p-4 shadow-md hover:scale-105 hover:shadow-lg transition transform cursor-pointer"
              >
                <Star className="text-yellow-400 w-8 h-8 mb-3" />
                <h3 className="text-lg font-semibold mb-2">{title}</h3>
                <p className="text-xs text-gray-300">
                  A collection of curated resources and study material. 
                </p>
              </motion.div>
            )
          )}
        </div>
      </section>

      {/* Announcements */}
      <section className="bg-white/5 py-10">
        <motion.h2
          className="text-xl font-bold mb-6 text-center"
          initial="hidden"
          whileInView="visible"
          variants={fadeInUp}
        >
          📢 Announcements & Events
        </motion.h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 px-4">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6, delay: i * 0.3 }}
              className="bg-white/10 rounded-lg p-4"
            >
              <Calendar className="text-yellow-400 w-6 h-6 mb-2" />
              <h3 className="font-semibold text-sm mb-1">
                Library Week Event {i}
              </h3>
              <p className="text-xs text-gray-400">
                Details about upcoming events, workshops or important
                announcements for library users.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Digital Resources */}
      <section className="py-10 max-w-7xl mx-auto px-4">
        <motion.h2
          className="text-xl font-bold mb-6 text-center"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
        >
          🌐 Digital Resources
        </motion.h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[Globe, Users, GraduationCap, Newspaper].map((Icon, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-white/10 p-4 rounded-lg text-center hover:bg-white/20 transition"
            >
              <Icon className="mx-auto mb-2 text-yellow-400 w-8 h-8" />
              <h4 className="font-semibold">Resource {i + 1}</h4>
              <p className="text-xs text-gray-300">
                Description for resource {i + 1} goes here. Access a variety of
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Video / Media Guides */}
      <section className="bg-white/5 py-10">
        <motion.h2
          className="text-xl font-bold mb-6 text-center"
          initial="hidden"
          whileInView="visible"
          variants={fadeInUp}
        >
          🎥 Video Tutorials & Guides
        </motion.h2>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6 px-4">
          {[1, 2].map((i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6, delay: i * 0.3 }}
              className="bg-white/10 p-4 rounded-lg"
            >
              <Video className="text-yellow-400 w-6 h-6 mb-2" />
              <h3 className="font-semibold text-sm mb-2">
                How to Use Digital Library {i}
              </h3>
              <p className="text-xs text-gray-400 mb-3">
                Step-by-step video guide to help users navigate and utilize the
                digital library features effectively.
              </p>
              <div className="aspect-video bg-black/40 rounded-lg flex items-center justify-center text-gray-400">
                Video Placeholder
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/90 py-8 text-center text-gray-400 mt-8">
        <Globe className="mx-auto mb-3" />
        <p className="max-w-xl mx-auto">
          🌍 International School Digital Library - Knowledge without borders. A
          hub for learning, collaboration and global academic growth.
        </p>
        <p className="text-xs ">© 2025 BookVerse Library. All rights reserved.</p>
      </footer>
    </div>
  );
}
