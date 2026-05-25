import React from "react";

export function Tabs({ activeTab, onChange }) {
  return (
    <nav className="tabs" aria-label="Main sections">
      <button
        className={activeTab === "ingredients" ? "tab active" : "tab"}
        type="button"
        onClick={() => onChange("ingredients")}
      >
        Ingredients
      </button>
      <button
        className={activeTab === "dishes" ? "tab active" : "tab"}
        type="button"
        onClick={() => onChange("dishes")}
      >
        Dishes
      </button>
    </nav>
  );
}
