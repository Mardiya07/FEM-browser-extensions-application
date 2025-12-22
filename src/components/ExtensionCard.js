import React from "react";

function ExtensionCard(props, handleChecked, isChecked) {
  return (
    <div className="extensionCard">
      <div className="cardTextDetailsWrapper">
        <img src={props.logo} alt="logo" />
        <div>
          <h2> {props.name}</h2>
          <p>{props.description}</p>
        </div>
      </div>
      <div className="editSection">
        <button className="btnRemove">Remove</button>

        <label className="toggleButton">
          <input
            type="checkbox"
            checked={isChecked}
            onChange={() => handleChecked}
          ></input>
          <span className="slider"></span>
        </label>
      </div>
    </div>
  );
}

export default ExtensionCard;
