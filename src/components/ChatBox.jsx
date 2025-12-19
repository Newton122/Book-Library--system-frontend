import { useState } from "react";

export default function ChatBox({ user }) {
  const [messages, setMessages] = useState([
    { sender: "librarian", text: "Hello! How can I help you today?" },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    const newMessage = { sender: user, text: input };
    setMessages([...messages, newMessage]);
    setInput("");

    // Simulate librarian auto-reply (later we replace with backend)
    if (user === "student") {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { sender: "librarian", text: "Got it! I'll check for you 📚" },
        ]);
      }, 1000);
    }
  };

  return (
    <div className="max-w-md mx-auto p-4 bg-white rounded-2xl shadow-lg">
      <h2 className="text-lg font-bold mb-2">Chat</h2>
      <div className="h-64 overflow-y-auto border p-2 rounded">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`my-1 p-2 rounded-xl ${
              msg.sender === user
                ? "bg-blue-500 text-white self-end text-right"
                : "bg-gray-200 text-left"
            }`}
          >
            <span className="block text-sm font-semibold">{msg.sender}</span>
            <span>{msg.text}</span>
          </div>
        ))}
      </div>

      <div className="flex mt-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 border rounded-l-xl p-2"
        />
        <button
        onClick={sendMessage}
        className="bg-blue-500 text-white px-4 rounded-r-xl"
        >
          Send
        </button>
      </div>
    </div>
  );
}
