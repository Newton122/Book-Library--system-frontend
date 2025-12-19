import axios from "axios";

const API_URL = "http://localhost:8080/api/students";

// Get all students
export const getStudents = async () => {
  return axios.get(API_URL);
};

// Add a new student
export const addStudent = async (student) => {
  return axios.post(API_URL, student);
};

// Delete a student by id
export const deleteStudent = async (id) => {
  return axios.delete(`${API_URL}/${id}`);
};
