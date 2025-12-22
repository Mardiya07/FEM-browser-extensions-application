import React from "react";
import Logo from "../assets/images/logo.svg";
import sunIcon from "../assets/images/icon-sun.svg";
import moonIcon from "../assets/images/icon-moon.svg";
function Header({ darkMode, onIconClick }) {
  return (
    <div className={`header ${darkMode ? "darkMode" : "lightMode"}`}>
      <img src={Logo} className="logo" alt="logo" fill="white"></img>

      <div className="themeIconWrapper" onClick={onIconClick}>
        <img
          src={darkMode ? sunIcon : moonIcon}
          alt="themeIcon"
          className="themeIcon"
        />
      </div>
    </div>
  );
}

export default Header;
