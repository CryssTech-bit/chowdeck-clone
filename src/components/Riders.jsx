import React from "react";
import Nav from "./navbar";
import riderImage from "../assets/Rider.svg";
const Riders = () => {
  return (
    <>
      {/* <Nav /> */}
      <div className="riders">
        <Nav />
        <div className="riders-content">
          <div className="riders-text">
            <p>
              Become a
              <br />
              Champion
            </p>
          </div>
          <div className="riders-img">
            <img src={riderImage} alt="Rider's image" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Riders;
