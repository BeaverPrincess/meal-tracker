import React from "react";

export function IngredientsTable({
  ingredients,
  isDeleting,
  onDeleteIngredient,
}) {
  if (ingredients.length === 0) {
    return null;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Dosage</th>
          <th>Protein</th>
          <th>Calories</th>
          <th aria-label="Actions"></th>
        </tr>
      </thead>
      <tbody>
        {ingredients.map((ingredient) => (
          <tr key={ingredient.id}>
            <td>{ingredient.name}</td>
            <td>
              {ingredient.dosage} {ingredient.unit}
            </td>
            <td>{ingredient.proteinPerDosage}</td>
            <td>{ingredient.caloriesPerDosage}</td>
            <td className="row-actions">
              <button
                className="danger-action"
                type="button"
                disabled={isDeleting}
                onClick={() => onDeleteIngredient(ingredient)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
