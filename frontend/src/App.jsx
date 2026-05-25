import React from "react";
import { useState } from "react";

import { Tabs } from "./components/Tabs";
import { DishesView } from "./features/dishes/DishesView";
import { IngredientsView } from "./features/ingredients/IngredientsView";
import "./styles.css";

export default function App() {
  const [activeTab, setActiveTab] = useState("ingredients");

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <h1>Meal Tracker</h1>
        </div>
      </header>

      <Tabs activeTab={activeTab} onChange={setActiveTab} />

      {activeTab === "ingredients" ? (
        <IngredientsView />
      ) : (
        <DishesView  />
      )}
    </main>
  );
}
