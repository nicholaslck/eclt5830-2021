import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [items, setItem] = useState([]);
  const [inputValues, setInputValues] = useState("");

  useEffect(() => {
    setInputValues("");
  }, [items]);

  return (
    <div className="App">
      <h1> Add your new task here </h1>
      <input
        value={inputValues}
        onChange={(e) => setInputValues(e.target.value)}
      />
      <button onClick={() => setItem([...items, inputValues])}>Save</button>
      <div className="list">
        <h2>My TODO list:</h2>
        <ol>
          {items.map((item) => (
            <li>{item}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default App;
