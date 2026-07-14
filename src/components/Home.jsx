import React from "react";
import Nav from "./navbar";

const Home = () => {
  return (
    <>
      <div className="home">
        <Nav />
        <p>Kun ci abinci?</p>
      </div>

      <div className="order-bar">
        <input
          className="order-input"
          type="text"
          placeholder="Enter a delivery address"
        />
      </div>
    </>
  );
};

export default Home;
