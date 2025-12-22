import React from "react";

function FilterSection() {
  return (
    <div className="filterSection">
      <h1>Extensions List</h1>
      <div className="filterButtonsWrapper">
        <button className="filterButton">All</button>
        <button className="filterButton">Active</button>
        <button className="filterButton">Inactive</button>
      </div>
    </div>
  );
}

export default FilterSection;
