import React from "react";

function formatNumber(value) {
  return Number(value || 0).toLocaleString(undefined, {
    maximumFractionDigits: 2,
  });
}

export function DishDetails({ dish }) {
  if (!dish) {
    return (
      <section className="dish-details">
        <p className="muted">Select a dish to see its ingredients.</p>
      </section>
    );
  }

  const dishIngredients = dish.dishIngredients || [];

  return (
    <section className="dish-details">
      <div className="dish-details-heading">
        <div>
          <h3>{dish.name}</h3>
          {dish.notice ? <p>{dish.notice}</p> : null}
        </div>
        <div className="dish-total-pills">
          <span>{formatNumber(dish.totalProtein)} protein</span>
          <span>{formatNumber(dish.totalCalories)} calories</span>
        </div>
      </div>

      {dishIngredients.length === 0 ? (
        <p className="muted">No ingredients attached to this dish.</p>
      ) : (
        <table className="dish-details-table">
          <thead>
            <tr>
              <th>Ingredient</th>
              <th>Amount</th>
              <th>Protein</th>
              <th>Calories</th>
            </tr>
          </thead>
          <tbody>
            {dishIngredients.map((dishIngredient) => (
              <tr key={dishIngredient.id}>
                <td>{dishIngredient.ingredient.name}</td>
                <td>
                  {formatNumber(dishIngredient.amount)} {dishIngredient.unit}
                </td>
                <td>{formatNumber(dishIngredient.protein)}</td>
                <td>{formatNumber(dishIngredient.calories)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
