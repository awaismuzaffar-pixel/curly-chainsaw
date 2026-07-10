import "./Sidebar.css";
// Import React
import React from "react";

// Sidebar component receives a prop: onSelectCategory
const Sidebar = ({ onSelectCategory }) => {
  return (
    <div className="sidebar">
      {/* Each button calls onSelectCategory with a keyword */}
      <button onClick={() => onSelectCategory("home")}>Home</button>
      <button onClick={() => onSelectCategory("trending")}>Trending</button>
      <button onClick={() => onSelectCategory("subscriptions")}>Subscriptions</button>
      <button onClick={() => onSelectCategory("library")}>Library</button>
    </div>
  );
};

export default Sidebar;

