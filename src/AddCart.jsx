import React, { useState, useEffect } from "react";

const AddCart = () => {
  const [name, setName] = useState("");
  const [user, setUser] = useState({
    name: "Ram",
    city: "Pune",
  });
  const [items, setItems] = useState(["Rice", "Dal"]);

  const setInputValue = (e) => {
    setName(e.target.value);
    console.log("My Name is", e.target.value);
  };

  const submitChangeData = () => {
    setUser({ ...user, city: "Mumbai" });
    setItems([...items, "Oil"]);
    setItems(items.filter((i) => i !== "Dal"));
    setItems(items.map((i) => (i === "Rice" ? "Wheat" : i)));
  };

  useEffect(() => {
    console.log("Updated name:", name);
  }, [name]);

  useEffect(() => {
    console.log("Updated user:", user);
  }, [user]);

  useEffect(() => {
    console.log("Updated items:", items);
  }, [items]);

  return (
    <>
      <input type="text" value={name} onChange={setInputValue} />

      <button onClick={submitChangeData}>Change Data</button>

      <p>Name: {name}</p>
      <p>
        User: {user.name}, {user.city}
      </p>
      <p>Items: {items.join(", ")}</p>
    </>
  );
};

export default AddCart;
