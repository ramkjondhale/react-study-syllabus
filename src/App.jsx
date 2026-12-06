import { useState } from "react";
import ProductCard from "./ProductCard";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <ProductCard name="Tomato" price={40} inStock={true} />
      <ProductCard name="Milk" price={30} unit="Packet" inStock={true} />
    </>
  );
}

export default App;
