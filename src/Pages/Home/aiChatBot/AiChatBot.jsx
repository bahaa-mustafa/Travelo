// import { BotIcon, Send, X } from "lucide-react";
// import { useRef, useState } from "react";

// export default function AiChatBot() {
//   const aiRef = useRef(null);
//   const [isOpen, setIsOpen] = useState(false);
//     const handleSend = () => {
//         console.log("send....");
        
//     };

//   return (
//     <div ref={aiRef} className="relative">
//       {isOpen && (
//         <div className="absolute bottom-16 right-0 w-[320px] h-105 bg-white rounded-xl shadow-2xl border overflow-hidden">
//           <div className="bg-[#27A599] text-white px-4 py-3 flex justify-between items-center">
//             <span className="font-bold">AI Assistant</span>
//             <button onClick={() => setIsOpen(false)}>
//               <X size={18} />
//             </button>
//           </div>

//           <div className="p-4 text-sm text-gray-600">
//             {" "}
//             Hello! How can I help you today?{" "}
//           </div>
//           <div className="p-2">
//             <input type="text" className="w-[75%] border rounded-lg p-2 text-sm absolute bottom-2 left-2" placeholder="Type your message here..." />
//             <button className="absolute bottom-2 right-2 bg-[#27A599] text-white px-3 py-1 rounded-lg text-sm hover:py-1.5 hover:px-3.5 transition-all text-center items-center" onClick={handleSend}><Send size={28} /></button>
//           </div>
//         </div>
//       )}

//       <button
//         onClick={() => setIsOpen(!isOpen)}
//         className="bg-[#27A599] px-5 py-3 rounded-full flex gap-2 items-center text-white font-bold border-4 border-white cursor-pointer shadow-lg hover:scale-105 transition"
//       >
//         <BotIcon />
//         <p>AI</p>
//       </button>
//     </div>
//   );
// }


import { BotIcon, Send, X } from "lucide-react";
import { useRef, useState } from "react";

export default function AiChatBot() {
  const aiRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    { from: "ai", text: "Hello! How can I help you today?" }
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!message.trim()) return;

    // add user message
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
      console.log("respone: "+ res);
      

      const data = await res.json();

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
        <div className="absolute bottom-16 right-0 w-[320px] h-[420px] bg-white rounded-xl shadow-2xl border flex flex-col overflow-hidden">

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
                {msg.text}
              </div>
            ))}

            {loading && (
              <div className="text-gray-400 text-xs">AI is typing...</div>
            )}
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
