import React from "react";
import Navbar from "./components/Navbar";
// import logo2 from "../assets/360_F_814547144_an4xSu5K7CVQM1oAukpYURr3h3fUqeql.jpg";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Home from "./components/Home";
const App = () => {
  return (
    <div className="bg-[#0d0d0d] text-white min-h-screen font-[Inter]">
      <Navbar></Navbar>
      <Home></Home>
      <Hero></Hero>
      <Footer></Footer>
    </div>
  );
};

export default App;
