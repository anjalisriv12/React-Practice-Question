import { useState, useEffect } from "react";

const useTemperatureConverter = () => {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");
  const [lastEdited, setLastEdited] = useState(null);

  useEffect(() => {
    if (lastEdited === "celsius") {
      const f = (parseFloat(celsius) * 9) / 5 + 32;
      if (!isNaN(f)) {
        setFahrenheit(f.toFixed(2));
      } else {
        setFahrenheit("");
      }
    }

    if (lastEdited === "fahrenheit") {
      const c = ((parseFloat(fahrenheit) - 32) * 5) / 9;
      if (!isNaN(c)) {
        setCelsius(c.toFixed(2));
      } else {
        setCelsius("");
      }
    }
  }, [celsius, fahrenheit, lastEdited]);

  const handleCelsiusChange = (e) => {
    setLastEdited("celsius");
    setCelsius(e.target.value);
  };

  const handleFahrenheitChange = (e) => {
    setLastEdited("fahrenheit");
    setFahrenheit(e.target.value);
  };

  return {
    celsius,
    fahrenheit,
    handleCelsiusChange,
    handleFahrenheitChange,
  };
};

export default useTemperatureConverter;
