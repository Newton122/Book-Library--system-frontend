import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Users, BookOpen, Settings, BarChart3 } from "lucide-react";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    // Backend removed — use local mock data for frontend-only mode
    const fetchUsers = async () => {
      setUsers([
        { id: "1", email: "admin@example.com", role: "admin" },
        { id: "2", email: "librarian@example.com", role: "librarian" },
        { id: "3", email: "student@example.com", role: "student" },
      ]);
    };
    fetchUsers();
  }, []);

  const updateRole = async (uid, newRole) => {
    // Frontend-only: update local state only
    setUsers(users.map(user => (user.id === uid ? { ...user, role: newRole } : user)));
  };

  const filteredUsers = users.filter(user =>
    user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 bg-gradient-to-br from-gray-900 via-purple-900 to-gray-800 min-h-screen text-white"
    >
      {/* Header */}
      <header className="mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight">
          ⚡ Admin Dashboard
        </h1>
        <p className="text-gray-300 mt-2">
          Manage users, roles, and library settings with ease.
        </p>
      </header>

      {/* Stats */}
      <section className="grid md:grid-cols-3 gap-6 mb-12">
        <motion.div whileHover={{ scale: 1.05 }} className="bg-gray-800 p-6 rounded-xl shadow-lg">
          <Users className="text-purple-400 w-8 h-8 mb-3" />
          <h3 className="text-lg font-semibold">Total Users</h3>
          <p className="text-2xl font-bold">{users.length}</p>
        </motion.div>
        <motion.div whileHover={{ scale: 1.05 }} className="bg-gray-800 p-6 rounded-xl shadow-lg">
          <BookOpen className="text-yellow-400 w-8 h-8 mb-3" />
          <h3 className="text-lg font-semibold">Roles</h3>
          <p className="text-2xl font-bold">
            {new Set(users.map(u => u.role)).size}
          </p>
        </motion.div>
        <motion.div whileHover={{ scale: 1.05 }} className="bg-gray-800 p-6 rounded-xl shadow-lg">
          <BarChart3 className="text-green-400 w-8 h-8 mb-3" />
          <h3 className="text-lg font-semibold">Reports</h3>
          <p className="text-2xl font-bold">Coming Soon</p>
        </motion.div>
      </section>

      {/* User Management */}
      <section className="bg-gray-800 p-6 rounded-2xl shadow-lg mb-12">
        <h2 className="text-2xl font-bold mb-4">👥 Manage User Roles</h2>
        
        {/* Search */}
        <div className="mb-6 flex items-center">
          <input
            type="text"
            placeholder="Search users by email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 placeholder-gray-400 focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-gray-300 border-b border-gray-600">
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Current Role</th>
                <th className="py-3 px-4">Change Role</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(user => (
                <motion.tr
                  key={user.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  whileHover={{ backgroundColor: "rgba(255,255,255,0.05)" }}
                  className="border-b border-gray-700"
                >
                  <td className="py-3 px-4">{user.email}</td>
                  <td className="py-3 px-4 capitalize">{user.role}</td>
                  <td className="py-3 px-4">
                    <select
                      value={user.role}
                      onChange={(e) => updateRole(user.id, e.target.value)}
                      className="bg-gray-700 border border-gray-600 text-white rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500"
                    >
                      <option value="student">Student</option>
                      <option value="librarian">Librarian</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Quick Links */}
      <section className="grid md:grid-cols-3 gap-6">
        <Link
          to="/library"
          className="bg-purple-600 hover:bg-purple-700 p-6 rounded-xl text-center font-semibold shadow-md transition"
        >
          📚 Go to Library
        </Link>
        <Link
          to="/settings"
          className="bg-yellow-500 hover:bg-yellow-600 p-6 rounded-xl text-center font-semibold shadow-md transition"
        >
          ⚙️ Settings
        </Link>
        <Link
          to="/reports"
          className="bg-green-500 hover:bg-green-600 p-6 rounded-xl text-center font-semibold shadow-md transition"
        >
          📊 Reports
        </Link>
      </section>
    </motion.div>
  );
};

export default AdminDashboard;
