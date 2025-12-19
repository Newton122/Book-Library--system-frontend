import { useEffect, useState } from "react";

function StudentList() {
  const [students, setStudents] = useState([]);   // ✅ Always initialize as []
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8080/api/students")
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching students:", err);
        setLoading(false);
      });
  }, []);

  // ✅ DELETE handler
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8080/api/students/${id}`, {
        method: "DELETE",
      });
      // Remove from UI without reload
      setStudents(students.filter((s) => s.id !== id));
    } catch (err) {
      console.error("Error deleting student:", err);
    }
  };

  if (loading) {
    return <p className="p-4">Loading students...</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Student List</h1>
      {students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <ul className="space-y-2">
          {students.map((student) => (
            <li
              key={student.id}
              className="bg-white p-4 rounded shadow flex justify-between items-center"
            >
              <div>
                <p><strong>{student.name}</strong></p>
                <p>Email: {student.email}</p>
              </div>
              <button
                onClick={() => handleDelete(student.id)}
                className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default StudentList;
