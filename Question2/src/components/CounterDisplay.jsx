const CounterDisplay = ({ total, remaining, warning }) => {
  return (
    <div>
      <p>Total Characters: {total}</p>
      <p>Remaining Characters: {remaining}</p>

      {warning && (
        <p style={{ color: "red" }}>
          Warning: Only {remaining} characters left!
        </p>
      )}
    </div>
  );
};

export default CounterDisplay;
