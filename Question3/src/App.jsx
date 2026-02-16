import useTemperatureConverter from "./hooks/useTemperatureConverter";
import TemperatureInput from "./components/TemperatureInput";

function App() {
  const {
    celsius,
    fahrenheit,
    handleCelsiusChange,
    handleFahrenheitChange,
  } = useTemperatureConverter();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Temperature Converter</h2>

      <TemperatureInput
        celsius={celsius}
        fahrenheit={fahrenheit}
        onCelsiusChange={handleCelsiusChange}
        onFahrenheitChange={handleFahrenheitChange}
      />
    </div>
  );
}

export default App;
