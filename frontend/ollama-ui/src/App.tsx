import { useState } from "react";
import axios from "axios";


function App() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message) return;

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:8080/api/ai/chat", {prompt: message,
      });

      setResponse(res.data.response);
    } catch (error) {
      console.error(error);
      setResponse("Error connecting to AI");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-[500px]">
        <h1 className="text-3xl font-bold text-center mb-6 text-indigo-600">
          🤖 Zyra by Nikk's
        </h1>

        <textarea
          className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400" rows={3}
          placeholder="Ask something..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button
          onClick={sendMessage}
          className="w-full mt-4 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition duration-300"
        >
          {loading ? "Thinking..." : "Send"}
        </button>

        {response && (
          <div className="mt-6 bg-gray-100 p-4 rounded-lg">
            <h2 className="font-semibold text-indigo-600">Response:</h2>
            <p className="mt-2 text-gray-700">{response}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
