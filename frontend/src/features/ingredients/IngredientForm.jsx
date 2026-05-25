import React from "react";

import { UNIT_OPTIONS } from "../../constants/units";

export const initialIngredientForm = {
  name: "",
  dosage: "100",
  unit: "g",
  proteinPerDosage: "",
  caloriesPerDosage: "",
};

export function IngredientForm({
  form,
  errors,
  isSubmitting,
  onChange,
  onSubmit,
}) {
  return (
    <form className="ingredient-form" onSubmit={onSubmit}>
      <h2>Add ingredient</h2>

      <label>
        Ingredient name
        <input
          name="name"
          type="text"
          value={form.name}
          onChange={onChange}
        />
      </label>

      <label>
        Reference amount
        <input
          name="dosage"
          type="number"
          min="0"
          step="any"
          value={form.dosage}
          onChange={onChange}
        />
      </label>

      <label>
        Reference unit
        <select name="unit" value={form.unit} onChange={onChange}>
          {UNIT_OPTIONS.map((unit) => (
            <option key={unit.value} value={unit.value}>
              {unit.label}
            </option>
          ))}
        </select>
      </label>

      <label>
        Protein (g)
        <input
          name="proteinPerDosage"
          type="number"
          min="0"
          step="any"
          value={form.proteinPerDosage}
          onChange={onChange}
        />
      </label>

      <label>
        Calories
        <input
          name="caloriesPerDosage"
          type="number"
          min="0"
          step="any"
          value={form.caloriesPerDosage}
          onChange={onChange}
        />
      </label>

      {errors.length > 0 ? (
        <div className="form-errors">
          {errors.map((error) => (
            <p key={error}>{error}</p>
          ))}
        </div>
      ) : null}

      <button className="primary-action" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Adding..." : "Add ingredient"}
      </button>
    </form>
  );
}
