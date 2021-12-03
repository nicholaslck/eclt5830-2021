import { useState } from "react";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import Home from "./pages/Home";
import MessageBoard from "./pages/MessageBoard";
import PostDetail from "./pages/PostDetail";

function App() {
  // const [message, setMessage] = useState("Ready...");

  // const onDemoClick = () => {
  //   fetch("/.netlify/functions/demo")
  //     .then((res) => res.json())
  //     .then((json) => {
  //       console.log(json);
  //       setMessage(json.value);
  //     })
  //     .catch((err) => console.error(err));
  // };

  // return (
  //   <div className="App">
  //     <button onClick={onDemoClick}>Demo Button</button>
  //     <p>{message}</p>
  //   </div>
  // );

  return (
    <div className="App">
      <Router>

        <Header />

        <Switch>
          <Route path="/message-board">
            <MessageBoard />
          </Route>
          <Route path="/posts/:postId">
            <PostDetail />
          </Route>
          <Route path="/">
            <Home />
          </Route>
        </Switch>
      </Router>
    </div>
  );
}

export default App;
