import React from "react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import "../App.css";
import logo from "../assets/default.svg";
import dropdown from "../assets/dropdown.svg";
import nigeria from "../assets/NigeriaFlag.svg";
import ghana from "../assets/GhanaFlag.svg";
import fulllogo from "../assets/defaultLogo.svg";

const Nav = () => {
  // const [option, setOptions] = useState(false);
  // function openOptions() {
  //   setOptions(!option);
  // }

  return (
    <>
      <div className="nav-container">
        <div className="left-nav">
          <div className="logo-country">
            <img className="logo" src={logo} alt="Logo" />
            <img className="logofull" src={fulllogo} alt="Logo" />
          </div>
          <div className="nations">
            <div className="nations-main">
              <img className="flag" src={nigeria} alt="" /> NG
              <img className="dropdown-icon" src={dropdown} alt="" />
            </div>
            <div className="nations-dropdown">
              <div className="nations-dropdown-header">
                {" "}
                <img className="flag" src={ghana} alt="" /> Ghana
              </div>
              <div className="nations-dropdown-header">
                {" "}
                <img className="flag" src={nigeria} alt="" /> Nigeria
              </div>
            </div>
          </div>
        </div>

        {/* navbar */}
        <nav className="nav-bar">
          <NavLink className="navigate" to="/company">
            Company
          </NavLink>
          <NavLink className="navigate" to="/riders">
            Riders
          </NavLink>
          <NavLink className="navigate" to="/vendors">
            Vendors
          </NavLink>

          {/* dropdown in nav */}
          <div className="product-dropdown ">
            <NavLink className="product-page navigate"> Products</NavLink>
            <div className="product-select">
              <div className="cwp">Chowpass</div>
              <div className="rly">Relay</div>
              <div className="ads">Ads</div>
              <div className="cst">Chowstore</div>
            </div>
          </div>
        </nav>
        <div className="menu"></div>
      </div>
      <div>
        <img src="assets" alt="" />
      </div>
      <div className="more-dropdown"></div>
      <div className="cart-icon"></div>
    </>
  );
};

export default Nav;
