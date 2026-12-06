function App() {
  const store = "Fresh Mart";
  const items = ["Rice", "Milk", "Eggs"];

  return (
    <>
      <h1>Welcome to {store}</h1>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}

export default App;
