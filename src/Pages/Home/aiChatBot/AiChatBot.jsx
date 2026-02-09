import { BotIcon, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function AiChatBot() {
  const aiRef = useRef(null);
  const messagesEndRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    { from: "ai", text: "Hello! How can I help you today?" }
  ]);
  const [loading, setLoading] = useState(false);
  const [typingIndex, setTypingIndex] = useState(null);
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    if (!messages.length) return;
    const lastIndex = messages.length - 1;
    const lastMessage = messages[lastIndex];
    if (lastMessage.from === "ai") {
      setTypingIndex(lastIndex);
      setTypedText("");
    } else {
      setTypingIndex(null);
      setTypedText("");
    }
  }, [messages]);

  useEffect(() => {
    if (typingIndex === null) return;
    const fullText = messages[typingIndex]?.text ?? "";
    if (!fullText) return;
    if (typedText.length >= fullText.length) return;

    const timer = setTimeout(() => {
      setTypedText(fullText.slice(0, typedText.length + 1));
    }, 20);

    return () => clearTimeout(timer);
  }, [typingIndex, typedText, messages]);

  useEffect(() => {
    if (!isOpen) return;
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, typedText, loading, isOpen]);

  const handleSend = async () => {
    if (!message.trim()) return;

    setMessages(prev => [...prev, { from: "user", text: message }]);
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("https://travelo-proxy.onrender.com/ai/chatbot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ text: message })
      });
      

      const data = await res.json();
// console.log(data);


      setMessages(prev => [
        ...prev,
        { from: "ai", text: data.answer || "Sorry, I couldn't understand." }
      ]);
    } catch (error) {
        console.log("erro in ai chat: " + error);
        
      setMessages(prev => [
        ...prev,
        { from: "ai", text: "⚠️ Something went wrong. Try again later." }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div ref={aiRef} className="relative">

      {isOpen && (
        <div className="absolute bottom-16 right-0 w-[320px] h-105 bg-white rounded-xl shadow-2xl border flex flex-col overflow-hidden">

          {/* Header */}
          <div className="bg-[#27A599] text-white px-4 py-3 flex justify-between items-center">
            <span className="font-bold">AI Assistant</span>
            <button onClick={() => setIsOpen(false)}>
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-3 space-y-2 overflow-y-auto text-sm">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`max-w-[80%] px-3 py-2 rounded-lg ${
                  msg.from === "user"
                    ? "bg-[#27A599] text-white ml-auto"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {index === typingIndex && msg.from === "ai"
                  ? typedText
                  : msg.text}
              </div>
            ))}

            {loading && (
              <div className="text-gray-400 text-xs">AI is typing...</div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-2 flex gap-2 border-t">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              type="text"
              className="flex-1 border rounded-lg p-2 text-sm"
              placeholder="Type your message..."
            />
            <button
              onClick={handleSend}
              className="bg-[#27A599] text-white px-3 py-2 rounded-lg hover:scale-105 transition"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#27A599] px-5 py-3 rounded-full flex gap-2 items-center text-white font-bold border-4 border-white cursor-pointer shadow-lg hover:scale-105 transition"
      >
        <BotIcon />
        <p>AI</p>
      </button>
    </div>
  );
}
