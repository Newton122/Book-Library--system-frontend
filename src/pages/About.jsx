// src/pages/About.jsx
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Globe,
  Star,
  Award,
  Mail,
  ArrowRight,
  BookOpen,
  Search,
  Linkedin,
  Twitter,
  Facebook,
  NotebookPen,
} from "lucide-react";
import PageWrapper from "../components/PageWrapper";



const reveal = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.08 } } };

export default function About() {
  const [activeMilestone, setActiveMilestone] = useState(0);

  
  const coreValues = [
    { title: "Open Access", desc: "Knowledge should be available to every learner, everywhere - no gatekeeping." },
    { title: "Student-First Design", desc: "Built by listening to what students and librarians actually need." },
    { title: "Quality Over Quantity", desc: "Curated, verified books and resources that matter for learning." },
    { title: "Simple, Not Complex", desc: "No bloat. Clean interface that works on any device or network." },
  ];

  const milestones = [
    { year: 2025, title: "Launch", desc: "BookVerse goes live with core search, auth, and book sharing." },
    { year: 2026, title: "Growth", desc: "Expanding to schools. Building librarian admin tools." },
    { year: 2027, title: "Scale", desc: "Multi-language support and offline-first mobile app." },
  ];

  const team = [
    { name: "Newton M", role: "Solo Founder & Developer", bio: "Building BookVerse full-time. Background in full-stack development and education tech. Coffee enthusiast." },
  ];

  const partners = [];

  
  useEffect(() => {
    const id = setInterval(() => {
      setActiveMilestone((m) => (m + 1) % milestones.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);


  const longIntroParagraphs = [
    `I started BookVerse to solve a problem I saw in every school I visited students struggling to find the right books, librarians overwhelmed by admin work. The result is a platform built for real classrooms-simple, fast and focused on what matters helping learners discover.`,
    `Every feature you see is the result of conversations with students and librarians. I believe the best product comes from deep listening and solving real problems, not chasing trends. BookVerse is built for people, by a person who believes education deserves better tools.`,
  ];

  return (
    <PageWrapper>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 text-gray-900">
        {/* HERO — PREMIUM */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            {/* premium decorative gradients */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.08 }}
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-indigo-300 via-purple-400 to-transparent blur-3xl"
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.05 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-0 right-0 w-96 h-96 bg-[radial-gradient(circle,_var(--tw-gradient-stops))] from-blue-200 to-transparent blur-3xl"
            />
          </div>

          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
                <motion.div variants={reveal} className="inline-flex items-center gap-2 px-3 py-1 bg-green-200 text-black-700 rounded-full text-sm font-arial font-medium mb-4">
                  <BookOpen size={12} /> Built for real classrooms
                </motion.div>

                <motion.h1 variants={reveal} className="text-3xl md:text-3xl font-bold font-arial bg-gradient-to-r from-blue-900 to-indigo-600 bg-clip-text text-transparent ">
                  BookVerse - Build for everyone.
                </motion.h1>

                <motion.p variants={reveal} className="mt-6 text-sm font-serif text-gray-700 leading-relaxed">
                  I built BookVerse to solve a real problem: students can't find books easily, and librarians drown in admin. It's a simple, fast platform designed for actual classrooms.
                </motion.p>

                <motion.div variants={reveal} className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="#team"
                    className="inline-flex items-center gap-1 bg-blue-900 hover:bg-blue-800 text-white px-5 py-2 rounded-lg font-serif font-semibold shadow-md hover:shadow-lg transition"
                  >
                    My Story
                  </a>
                  <a
                    href="/library"
                    className="inline-flex items-center gap-1 border-2 border-gray-900 px-5 py-2 rounded-lg text-gray-900 font-serif hover:bg-gray-100 transition"
                  >
                    Browse Books
                  </a>
                </motion.div>

                <motion.div variants={reveal} className="mt-8 flex flex-col gap-3 text-sm text-gray-600">
                  <span className="inline-flex items-center gap-2">
                    <Globe size={16} className="text-purple-600" /> Global access to knowledge
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <NotebookPen size={16} className="text-yellow-500" /> 5000+ books curated for learning
                  </span>
                </motion.div>
              </motion.div>

              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="relative group">
                <div className="relative rounded-lg overflow-hidden border-2 border-gray-900">
                  <img
                    alt="library"
                    src="/bookstore.jpg"
                    className="w-full h-[400px] object-cover"
                  />
                </div>

                <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="mt-6 flex items-center justify-between gap-4">
                  <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg flex-1">
                    <div className="text-xs font-semibold fon-serif text-purple-600">BUILT SOLO</div>
                    <div className="font-semibold font-serif text-gray-900 mt-1">Full-Stack. Product-Focused. Learning-Driven.</div>
                  </div>
                  <div className="bg-gradient-to-br from-purple-600 to-indigo-600 text-white rounded-xl p-4 shadow-lg text-center">
                    <div className="text-xs font-medium font-serif opacity-90">Passion Project</div>
                    <div className="text-2xl font-semobold font-serif mt-1">Dev</div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* MISSION & QUICK FACTS */}
        <section id="mission" className="py-20 bg-gradient-to-b from-white to-gray-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-3 gap-10 items-start">
              <motion.div variants={reveal} className="md:col-span-2">
                <h2 className="text-3xl font-arial font-bold text-gray-900">Our mission</h2>
                <p className="mt-6 text-base font-serif text-gray-700 leading-relaxed max-w-3xl">
                  To make knowledge discoverable, dependable, and delightful. I focus on a no-nonsense reading experience and librarian workflows that reduce admin overhead so educators can focus on what matters: teaching.
                </p>

                <div className="mt-8 grid sm:grid-cols-2 gap-4">
                  {coreValues.map((v, i) => (
                    <motion.div key={i} variants={reveal} className="bg-white border-1 round-lg border-gray-900 p-5 hover:bg-gray-50 transition">
                      <div className="text-base font-arial font-bold round-lg text-gray-900">{v.title}</div>
                      <p className="text-sm font-serif text-gray-600 mt-3">{v.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={reveal} className="bg-blue-900 text-white p-8 border-2 border-black">
                <div className="flex items-start gap-4">
                  <div className="bg-white text-blue-900 p-3 flex-shrink-0">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-white/90 font-medium">SOLO BUILDER</div>
                    <div className="text-2xl font-bold mt-2">Big Mission.</div>
                    <p className="text-sm mt-3 text-white/95 leading-relaxed">
                      Full-stack developer, product thinker, education believer. Building BookVerse with a focus to helping learners and teachers.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* LONG INTRO (human paragraphs) */}
        <section className="py-12">
          <div className="max-w-5xl mx-auto px-6 text-gray-700 space-y-6">
            {longIntroParagraphs.map((para, idx) => (
              <motion.p key={idx} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * idx }}>
                {para}
              </motion.p>
            ))}
          </div>
        </section>

        {/* THE JOURNEY — SHORT & PERSONAL */}
        {/*<section className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <motion.h3 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} className="text-3xl md:text-3xl font-arial font-bold text-gray-900">
                My Journey
              </motion.h3>
              <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} className="mt-4 text-base font-serif text-gray-700 max-w-2xl mx-auto font-light">
                From frustration to building something real.
              </motion.p>
            </div>*

            <motion.div initial="hidden" whileInView="visible" variants={stagger} className="space-y-6">
              {milestones.map((m, i) => (
                <motion.div 
                  key={i} 
                  variants={reveal}
                  className="flex gap-6 items-start"
                >
                  <div className="flex-shrink-0 w-20 h-20 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                    <span className="text-2xl font-serif font-bold text-gray-900">{m.year}</span>
                  </div>
                  <div className="flex-1 bg-gradient-to-r from-blue-900 to-blue-800 rounded-xl p-6 text-gray-900 hover:shadow-lg transition">
                    <h4 className="text-lg font-arial font-bold text-white mb-2">{m.title}</h4>
                    <p className="text-sm font-serif leading-relaxed text-white/95 font-light">{m.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>/}

        {/* TEAM — SOLO FOUNDER FOCUS */}
        <section id="team" className="py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <motion.h3 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} className="text-3xl font-arial font-bold text-gray-900">
                Behind BookVerse
              </motion.h3>
              <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} className="mt-4 text-base font-serif text-gray-700 max-w-2xl mx-auto">
                A solo founder focused on solving real problems for students and teachers.
              </motion.p>
            </div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-1 gap-8 max-w-3xl mx-auto">
              {team.map((member, i) => (
                <motion.div key={i} variants={reveal} className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition">
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="flex-shrink-0">
                      <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-indigo-600 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                        NM
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="text-xl font-arial font-bold text-gray-900">{member.name}</div>
                      <div className="text-base font-serif text-blue-900 font-semibold mt-1">{member.role}</div>
                      <p className="text-sm font-serif text-gray-700 mt-4 leading-relaxed">
                        {member.bio}
                      </p>
                      <div className="mt-6 flex gap-3">
                        <a href="mailto:contact@bookverse.com" className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition flex items-center gap-2">
                          <Mail size={16} /> Contact
                        </a>
                        <a href="https://x.com/Newton549899" target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition flex items-center gap-2">
                          <Twitter size={14} /> Twitter
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>



        {/* STATS (IMPACT) */}
        <section className="py-20 bg-gradient-to-b from-white to-gray-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <motion.h4 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} className="text-4xl font-bold bg-gradient-to-r from-purple-900 to-indigo-600 bg-clip-text text-transparent">
                Growing Impact expected
              </motion.h4>
              <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} className="mt-4 text-gray-600 max-w-2xl mx-auto">
                Real numbers from real people using BookVerse.
              </motion.p>
            </div>

            <motion.div initial="hidden" whileInView="visible" variants={stagger} className="grid md:grid-cols-4 gap-6">
              <motion.div variants={reveal} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center hover:shadow-xl transition">
                <div className="text-sm font-semibold text-purple-600 uppercase tracking-wide">Books Available</div>
                <div className="text-4xl font-bold mt-3 text-gray-900">500+</div>
              </motion.div>
              <motion.div variants={reveal} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center hover:shadow-xl transition">
                <div className="text-sm font-semibold text-purple-600 uppercase tracking-wide">Active Users</div>
                <div className="text-4xl font-bold mt-3 text-gray-900">5K+</div>
              </motion.div>
              <motion.div variants={reveal} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center hover:shadow-xl transition">
                <div className="text-sm font-semibold text-purple-600 uppercase tracking-wide">Countries</div>
                <div className="text-4xl font-bold mt-3 text-gray-900">20+</div>
              </motion.div>
              <motion.div variants={reveal} className="bg-gradient-to-br from-purple-600 to-indigo-600 text-white p-8 rounded-2xl shadow-lg text-center">
                <div className="text-sm font-semibold uppercase tracking-wide opacity-90">Built By</div>
                <div className="text-4xl font-bold mt-3">1</div>
                <div className="text-sm mt-2 opacity-90">Passionate Developer</div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* CONTRIBUTIONS & PARTNERSHIPS */}
        <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <div className="text-center font-serif mb-12">
              <motion.h4 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} className="text-4xl font-bold bg-gradient-to-r from-purple-900 to-indigo-600 bg-clip-text text-transparent">
                Let's work together
              </motion.h4>
              <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} className="mt-4 text-gray-700 max-w-2xl mx-auto text-sm">
                Schools, libraries, and partners — let's make BookVerse better, together.
              </motion.p>
            </div>

            <motion.div initial="hidden" whileInView="visible" variants={stagger} className="grid md:grid-cols-2 gap-8">
              <motion.div variants={reveal} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                <div className="inline-block px-3 py-1 bg-green-200 text-black-700 rounded-full text-sm font-semibold mb-4">
                  FOR SCHOOLS
                </div>
                <h5 className="text-2xl font-semibold text-gray-900 mt-4">School Partnerships</h5>
                <p className="text-gray-700 mt-4 font-serif leading-relaxed">
                  Bring BookVerse to your school. We offer onboarding, librarian support, and customization for your needs.
                </p>
                <div className="mt-6 font-serif space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-purple-600 rounded-full" />
                    <span className="text-gray-700">Free trial for pilot programs</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-purple-600 rounded-full" />
                    <span className="text-gray-700">Dedicated support during launch</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-purple-600 rounded-full" />
                    <span className="text-gray-700">Custom catalog import</span>
                  </div>
                </div>
                <a href="mailto:brightonmatic4@gmail.com" className="mt-6 inline-flex items-center gap-2 bg-blue-900 text-white px-6 py-3 rounded-lg font-serif font-semibold hover:bg-blue-800 transition">
                  Get in touch
                </a>
              </motion.div>

              <motion.div variants={reveal} className="bg-gradient-to-br from-indigo-50 to-purple-50 p-8 rounded-2xl shadow-lg border border-purple-200">
                <div className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 font-serif rounded-full text-sm font-semibold mb-4">
                  FOR EVERYONE
                </div>
                <h5 className="text-2xl font-semibold font-arial text-gray-900 mt-4">Feedback & Contributions</h5>
                <p className="text-gray-700 mt-4 font-serif leading-relaxed">
                  Have ideas? Found a bug? I'm building BookVerse in the open and love hearing from users.
                </p>
                <div className="mt-6 space-y-3">
                  <div>
                    <a href="/contact" className="text-blue-900 hover:underline font-serif">Share feedback →</a>
                  </div>
                  <div>
                    <a href="mailto:brightonmatic4@gmail.com" className="text-blue-900 hover:underline font-serif">hello@bookverse.com</a>
                  </div>
                  <div>
                    <a href="https://x.com/Newton549899" target="_blank" rel="noopener noreferrer" className="text-blue-900 hover:underline font-serif">@bookverse</a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>
        {/* FAQ */}
        <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-5xl mx-auto px-6">
            <h4 className="text-2xl font-arial font-bold mb-6">Questions?</h4>
            <div className="space-y-4">
              <motion.div initial="hidden" whileInView="visible" variants={reveal} className="bg-white p-6 rounded-xl shadow">
                <div className="font-arial font-bold">How do I join BookVerse?</div>
                <p className="text-sm font-serif text-gray-600 mt-2">Students or staff can register using the Sign Up button. For school-wide deployments we handle account provisioning with IT or admins.</p>
              </motion.div>
              <motion.div initial="hidden" whileInView="visible" variants={reveal} className="bg-white p-6 rounded-xl shadow">
                <div className="font-arial font-bold">Can we import our existing catalog?</div>
                <p className="text-sm font-serif text-gray-600 mt-2">Yes — we support CSV and many library metadata exports. Contact our partnerships team to start migration.</p>
              </motion.div>
              <motion.div initial="hidden" whileInView="visible" variants={reveal} className="bg-white p-6 rounded-xl shadow">
                <div className="font-arial font-bold">What about student privacy?</div>
                <p className="text-sm font-serif text-gray-600 mt-2">Privacy is core. We follow strict data usage policies and only store what’s necessary for the experience. For enterprise deployments we provide data processing agreements.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* NEWSLETTER */}
        <section className="py-16 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <motion.h4 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} className="text-3xl font-bold">
              Stay in the loop
            </motion.h4>
            <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} className="mt-3 text-white/90 max-w-2xl mx-auto">
              Monthly updates on new collections, features and stories from our community.
            </motion.p>

            <motion.form initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="mt-8 flex flex-col md:flex-row justify-center gap-3 max-w-md mx-auto">
              <input aria-label="Email" type="email" placeholder="your@school.edu" className="px-5 py-3 rounded-lg flex-1 text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-yellow-400" />
              <button className="px-6 py-3 bg-yellow-400 hover:bg-yellow-300 text-gray-900 rounded-lg font-bold transition">Subscribe</button>
            </motion.form>

            <div className="mt-6 text-sm text-white/80">
              No spam. Just useful stuff. <a href="/privacy" className="underline hover:text-white">Privacy policy</a>.
            </div>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center font-serif justify-between gap-8">
            <div>
              <div className="text-sm font-semibold text-blue-900 uppercase tracking-wide">Ready?</div>
              <div className="text-2xl md:text-3xl font-serif font-bold text-gray-900 mt-2">Bring BookVerse to your school.</div>
              <p className="text-gray-700 mt-3 max-w-lg font-light">Free pilot, dedicated support and a partner who cares about your success.</p>
            </div>

            <div className="flex gap-4">
              <a href="mailto:schools@bookverse.com" className="px-6 py-3 bg-blue-900 text-white rounded-lg font-serif font-semibold hover:bg-blue-800 shadow-md transition">
                Contact us
              </a>
              <a href="/library" className="px-6 py-3 border-2 border-gray-900 rounded-lg font-serif font-semibold text-gray-900 hover:bg-gray-100 transition">
                Browse
              </a>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <section className="py-12 bg-gray-900 text-gray-300 text-sm">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <div className="font-semibold text-white mb-3">BookVerse</div>
                <ul className="space-y-2">
                  <li><a href="/" className="hover:text-white transition">Home</a></li>
                  <li><a href="/library" className="hover:text-white transition">Library</a></li>
                  <li><a href="/about" className="hover:text-white transition">About</a></li>
                </ul>
              </div>
              <div>
                <div className="font-semibold text-white mb-3">Support</div>
                <ul className="space-y-2">
                  <li><a href="/contact" className="hover:text-white transition">Contact</a></li>
                  <li><a href="mailto:brightonmatic4@gmail.com" className="hover:text-white transition">Email us</a></li>
                  <li><a href="/privacy" className="hover:text-white transition">Privacy</a></li>
                </ul>
              </div>
              <div>
                <div className="font-semibold text-white mb-3">Connect</div>
                <div className="flex gap-4">
                  <a href="https://x.com/Newton549899" target="_blank" rel="noopener noreferrer" className="hover:text-white transition" aria-label="Twitter">
                    <Twitter size={18} />
                  </a>
                  <a href="linkedin.com/in/brighton-matikiti-1a48b2365" target="_blank" rel="noopener noreferrer" className="hover:text-white transition" aria-label="LinkedIn">
                    <Linkedin size={18} />
                  </a>
                  <a href="mailto:hello@bookverse.com" className="hover:text-white transition" aria-label="Email">
                    <Mail size={18} />
                  </a>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
              © {new Date().getFullYear()} BookVerse. Built with care for students and teachers everywhere.
            </div>
          </div>
        </section>
      </div>
    </PageWrapper>
  );
}
