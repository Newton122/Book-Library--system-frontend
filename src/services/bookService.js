import axios from "axios";

const API_URL = "http://localhost:8080/api/books";

// Get all books
export const getBooks = () => axios.get(API_URL);

// Add book
export const addBook = (book) => axios.post(API_URL, book);

// Update book
export const updateBook = (id, book) => axios.put(`${API_URL}/${id}`, book);

// Delete book
export const deleteBook = (id) => axios.delete(`${API_URL}/${id}`);
