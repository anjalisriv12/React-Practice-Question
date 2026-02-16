import { useState, useRef, useEffect } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [focusCount, setFocusCount] = useState(0);

  const inputRef = useRef(null);
  const previousMessageRef = useRef("");


  const handleFocus = () => {
    setFocusCount((prev) => prev + 1);
  };

 
  useEffect(() => {
    if (
      message &&
      message !== previousMessageRef.current
    ) {
      setMessages((prev) => [...prev, message]);
      previousMessageRef.current = message;
    }
  }, [message]);

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Focus Tracker with Input History</h2>

      <input
        ref={inputRef}
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onFocus={handleFocus}
        placeholder="Type something..."
      />

      <button onClick={focusInput}>
        Focus Input
      </button>

      <p>Input Focus Count: {focusCount}</p>

      <h4>Message History:</h4>
      <ul>
        {messages.map((msg, index) => (
          <li key={index}>{msg}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
