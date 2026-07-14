import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Company from "./components/Company";
import Riders from "./components/Riders";
import Vendors from "./components/Vendors";
import Products from "./components/Products";

const Approuter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/company" element={<Company />} />
      <Route path="/vendors" element={<Vendors />} />
      <Route path="/riders" element={<Riders />} />
      <Route path="/products" element={<Products />} />
    </Routes>
  );
};

export default Approuter;
