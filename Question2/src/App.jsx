import useCharacterCounter from "./hooks/useCharacterCounter";
import CounterDisplay from "./components/CounterDisplay";

function App() {
  const { text, remaining, warning, handleChange } =
    useCharacterCounter(50);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Live Character Counter</h2>

      <textarea
        value={text}
        onChange={handleChange}
        placeholder="Type your message..."
        rows="4"
        cols="40"
      />

      <CounterDisplay
        total={text.length}
        remaining={remaining}
        warning={warning}
      />
    </div>
  );
}

export default App;
