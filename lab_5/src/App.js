import {useState} from 'react';
import './App.css';

function App() {

  const [response, setResponse] = useState({message: "222 Result from Netlify function here"})

  const message = response.message

  const onButtonClick = () => {
    fetch("/.netlify/functions/demo")
    .then(response => {
      console.log(response);
      return response.json()
    })
    .then(json => {
      console.log(json);
      setResponse(json);
    })
  }

  return (
    <div className="App">
      <div>
        <button onClick={onButtonClick}>Click Me</button>
      </div>
      <div>
        {message}
      </div>
    </div>
  );
}

export default App;
