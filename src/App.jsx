import React from "react";
import Card from "./Card";
import { useState } from "react";
const App = () => {
  //create state
  //manage state
  //change state
  //sabhi child me state ko sync karo
  const [name, setName] = useState("");
  return (
    <>
      {/* child 1 */}
      <Card title="card1" name={name} setName={setName} />
      {/* child 2 */}
      <Card title="card2" name={name} setName={setName} />
      <p>I am inside the parent component :{name}</p>
    </>
  );
};

export default App;
