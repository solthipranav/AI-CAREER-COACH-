"use client";
import { useState, useRef, useEffect } from "react";

export default function QnaChat() {
  const [messages, setMessages] = useState<any[]>([
    { role: "system", content: "You are a helpful AI career coach." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  async function sendMessage() {
    if (!input.trim()) return;
    const userMsg = { role: "user", content: input.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/qna", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });
      const data = await res.json();
      if (data.reply) {
        setMessages((m) => [...newMessages, data.reply]);
      } else {
        setMessages((m) => [...newMessages, { role: "assistant", content: "No reply from server." }]);
      }
    } catch (err) {
      setMessages((m) => [...newMessages, { role: "assistant", content: "Network error." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">AI Career Q&A Chat</h2>

      <div ref={scrollRef} className="bg-white border rounded-lg p-4 h-[420px] overflow-y-auto">
        {messages.filter((m) => m.role !== "system").map((msg, i) => (
          <div key={i} className={`my-2 flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`px-4 py-2 rounded-lg max-w-[70%] ${msg.role === "user" ? "bg-linear-to-r from-purple-500 to-pink-500 text-white" : "bg-gray-100 text-black"}`}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && <div className="text-sm text-gray-500 mt-2">Thinking...</div>}
      </div>

      <div className="flex gap-2 mt-4">
        <input
          className="flex-1 border rounded-md p-2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask career question..."
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
        />
        <button onClick={sendMessage} className="px-4 py-2 text-white rounded-md bg-linear-to-r from-purple-600 to-pink-500">
          Send
        </button>
      </div>
    </div>
  );
}
