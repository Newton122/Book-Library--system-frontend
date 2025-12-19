
import { useParams, Link } from "react-router-dom";

const books = [
  { id: 1, title: "Clean Code", author: "Robert C. Martin", category: "Programming", cover: "https://source.unsplash.com/300x400/?code", description: "A handbook of agile software craftsmanship, showing how to write clean, maintainable, and scalable code." },
  { id: 2, title: "The Pragmatic Programmer", author: "Andy Hunt & Dave Thomas", category: "Programming", cover: "https://source.unsplash.com/300x400/?developer", description: "Classic book offering tips and philosophies for becoming a better, pragmatic programmer." },
  { id: 3, title: "You Don’t Know JS", author: "Kyle Simpson", category: "JavaScript", cover: "https://source.unsplash.com/300x400/?javascript", description: "Deep dive into JavaScript's core mechanisms and advanced concepts." },
  { id: 4, title: "Atomic Habits", author: "James Clear", category: "Self-help", cover: "https://source.unsplash.com/300x400/?reading", description: "Powerful book about building good habits, breaking bad ones, and mastering tiny behaviors for remarkable results." },
  { id: 5, title: "Deep Work", author: "Cal Newport", category: "Productivity", cover: "https://source.unsplash.com/300x400/?books", description: "Teaches the importance of deep, focused work in a distracted world and how to achieve it." },
  { id: 6, title: "Design Patterns", author: "Erich Gamma et al.", category: "Programming", cover: "https://source.unsplash.com/300x400/?design", description: "The classic book that explains reusable solutions to common software design problems." },
];

export default function BookDetail() {
  const { id } = useParams();
  const book = books.find((b) => b.id === parseInt(id));

  if (!book) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-red-600">❌ Book not found</h2>
        <Link to="/library" className="text-purple-600 underline mt-4 block">
          Back to Library
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row gap-8 items-center">
        {/* Book Cover */}
        <img
          src={book.cover}
          alt={book.title}
          className="w-72 h-96 object-cover shadow-lg rounded-lg"
        />

        {/* Book Info */}
        <div>
          <h1 className="text-3xl font-bold text-purple-700">{book.title}</h1>
          <p className="text-gray-600 mt-2 text-lg">by {book.author}</p>
          <p className="text-sm text-purple-500 font-semibold mt-1">
            Category: {book.category}
          </p>

          <p className="mt-6 text-gray-700 leading-relaxed">
            {book.description}
          </p>

          <div className="mt-8 flex gap-4">
            <Link
              to="/library"
              className="px-4 py-2 bg-purple-600 text-white rounded-lg shadow hover:bg-purple-700 transition"
            >
              ← Back to Library
            </Link>
            <button className="px-4 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition">
              📥 Borrow Book
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
