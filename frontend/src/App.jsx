import React from "react";
import "./App.css";
import Header from "./components/Header";
import PostComposer from "./components/PostComposer";

function App() {
  return (
    <div className="app">
      <Header />
      <PostComposer />
    </div>
  );
}

export default App;