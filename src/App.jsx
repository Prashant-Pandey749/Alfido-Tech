import React from "react";
import Task1 from "./Task1";
import Task2 from "./Task2";
import Task4 from "./Task4";
import Nabar from "./Nabar";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <>
      <BrowserRouter>
        <Nabar />
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route  path="/about" element={<About/>}/>
          <Route path="/contact" element={< Contact/>} />
        </Routes>
      </BrowserRouter>
      {/* <Task1/> */}
      {/* <Task2/> */}
      {/* <Task4/> */}
    </>
  );
}

export default App;
