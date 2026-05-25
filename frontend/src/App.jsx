import React from "react";
import { useState } from "react";

import { Tabs } from "./components/Tabs";
import { DishesPlaceholder } from "./features/dishes/DishesPlaceholder";
import { IngredientsView } from "./features/ingredients/IngredientsView";
import "./styles.css";

export default function App() {
  const [activeTab, setActiveTab] = useState("ingredients");

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <h1>Meal Tracker</h1>
          <p>Track ingredients now, compose dishes later.</p>
        </div>
      </header>

      <Tabs activeTab={activeTab} onChange={setActiveTab} />

      {activeTab === "ingredients" ? (
        <IngredientsView />
      ) : (
        <DishesPlaceholder />
      )}
    </main>
  );
}
