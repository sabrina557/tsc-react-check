import React from "react";
import Greeting from "./Greeting";
import Counter from "./Counter";

function App() {
  return (
    <div style={{ padding: 20 }}>
      <Greeting name="Sabrina" />
      <hr />
      <Counter />
    </div>
  );
}

export default App;
