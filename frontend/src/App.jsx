import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [jokes, setJokes] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/jokes")
      .then((response) => {
        setJokes(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []); // 👈 important

  return (
    <>
      <h1>chai aur code</h1>
      <p>Jokes: {jokes.length}</p>

      {
      jokes.map((jokes, index) => (
        <div key={jokes.id || index}>
          <h3>{jokes.title}</h3>
          <p>{jokes.description}</p>
        </div>
      ))}
    </>
  );
}

export default App;
