import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageWrapper from "../components/PageWrapper";
import Accordion from "../components/Accordion";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  };

  // Animations
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  return (
    <PageWrapper>
      <div className="font-serif text-xs">
      {/* Hero Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        variants={fadeInUp}
        className="relative bg-gradient-to-r from-gray-900 via-blue-900 to-gray-800 py-20 text-center text-white"
      >
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-2xl md:text-3xl font-extrabold mb-4 tracking-tight"
        >
          📩 Contact <span className="text-blue-400">BookVerse</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="max-w-2xl mx-auto text-gray-300 text-sm"
        >
          Got questions, ideas, or feedback? We’d love to hear from you.
          Reach out and let’s build the future of global education together.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          className="absolute inset-0 bg-[url('/contact-bg.jpg')] opacity-20 bg-cover bg-center"
        />
      </motion.section>

      {/* Contact Form + Info */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={stagger}
        className="py-16 px-6 md:px-20 bg-gradient-to-br from-gray-50 to-gray-100"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            variants={fadeInUp}
            className="bg-white/90 p-6 rounded-2xl shadow-xl backdrop-blur-lg border border-gray-200 space-y-4"
          >
            <h2 className="text-xl font-bold text-gray-800">Send us a message</h2>
            <p className="text-xs text-gray-600">
              Fill out the form below and we’ll get back to you as soon as possible.
            </p>

            <div>
              <label className="block mb-1 text-xs text-gray-700">Full Name</label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full p-2 border rounded-md text-xs focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block mb-1 text-xs text-gray-700">Email</label>
              <input
                type="email"
                placeholder="Your email"
                className="w-full p-2 border rounded-md text-xs focus:ring-2 focus:ring-purple-500"
                required
              />
            </div>

            <div>
              <label className="block mb-1 text-xs text-gray-700">Message</label>
              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full p-2 border rounded-md text-xs focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              type="submit"
              className="w-full bg-purple-600 text-white py-2 rounded-md text-xs font-semibold hover:bg-blue-700 transition"
            >
              Send Message
            </motion.button>

            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="mt-4 p-3 bg-green-100 border border-green-300 text-green-700 rounded-md text-center text-xs"
                >
                  ✅ Your message has been sent successfully (demo)!
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>

          {/* Info */}
          <motion.div variants={fadeInUp} className="space-y-8">
            <h2 className="text-xl font-bold text-gray-800">Get in Touch</h2>
            <p className="text-xs text-gray-600">
              Whether you’re a student, educator or partner, we’re here to help you.
            </p>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-700"> </h3>
                <p className="text-xs text-gray-600"> Algeria</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-700">📞 Phone</h3>
                <p className="text-xs text-gray-600">078288384</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-700">📧 Email</h3>
                <p className="text-xs text-gray-600">brighton@gmail.com</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-700">🕒 Working Hours</h3>
                <p className="text-xs text-gray-600">Mon–Fri: 9am – 6pm</p>
                <p className="text-xs text-gray-600">Sat: 10am – 2pm</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Map Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        transition={{ duration: 0.9 }}
        className="relative py-12 bg-gray-900 text-white"
      >
        <h2 className="text-xl font-bold text-center mb-6">🌍 Our Location</h2>
        <div className="relative max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-xl border-4 border-blue-500">
          <iframe
            src="https://www.google.com/maps/place/Algiers/@36.7597828,3.0541535,12z/data=!3m1!4b1!4m6!3m5!1s0x128fad6795639515:0x4ba4b4c9d0a7e602!8m2!3d36.7323096!4d3.087513!16s%2Fg%2F11c0wbpp1b?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D"
            width="100%"
            height="320"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            className="grayscale hover:grayscale-0 transition-all duration-500"
          ></iframe>
        </div>
      </motion.section>

      {/* Newsletter */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        variants={fadeInUp}
        className="bg-gradient-to-r from-purple-700 to-blue-900 py-20 text-center text-white"
      >
        <h3 className="text-xl font-bold mb-4">📬 Subscribe to Our Newsletter</h3>
        <p className="text-xs text-gray-300 mb-4">
          Get the latest updates, news and special offers from BookVerse.
        </p>
        <form className="flex justify-center space-x-3 max-w-xl mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="p-2 rounded-md w-64 text-gray-800 border text-xs"
          />
          <button
            type="submit"
            className="bg-yellow-400 text-black px-4 py-2 rounded-md text-xs font-semibold hover:bg-yellow-500 transition"
          >
            Subscribe
          </button>
        </form>
      </motion.section>

      {/* FAQ */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        variants={fadeInUp}
        className="py-20 px-6 md:px-20 bg-gray-50"
      >
        <h2 className="text-xl font-bold text-center text-gray-800 mb-8">
          ❓ Frequently Asked Questions
        </h2>
        <div className="max-w-4xl mx-auto space-y-6">
          <Accordion
            question="How do I sign up?"
            answer="Click the Sign Up button in the navbar and follow the instructions."
          />
          <Accordion
            question="Do you support international students?"
            answer="Yes, BookVerse is designed for a global audience."
          />
          <Accordion
            question="Can I access the library without login?"
            answer="Basic browsing is available, but saving and dashboard require login."
          />
        </div>
      </motion.section>
      </div>
    </PageWrapper>
  );
}

export default Contact;
