import React from "react";
import { gql, useMutation, useQuery } from "@apollo/client";
import { useState } from "react";

import "./styles.css";

const INGREDIENTS_QUERY = gql`
  query Ingredients {
    ingredients {
      id
      name
      dosage
      unit
      proteinPerDosage
      caloriesPerDosage
    }
  }
`;

const CREATE_INGREDIENT_MUTATION = gql`
  mutation CreateIngredient(
    $name: String
    $dosage: Float
    $unit: String
    $proteinPerDosage: Float
    $caloriesPerDosage: Float
  ) {
    createIngredient(
      name: $name
      dosage: $dosage
      unit: $unit
      proteinPerDosage: $proteinPerDosage
      caloriesPerDosage: $caloriesPerDosage
    ) {
      ok
      errors
      ingredient {
        id
        name
        dosage
        unit
        proteinPerDosage
        caloriesPerDosage
      }
    }
  }
`;

const DELETE_INGREDIENT_MUTATION = gql`
  mutation DeleteIngredient($id: ID!) {
    deleteIngredient(id: $id) {
      ok
      errors
      deletedId
    }
  }
`;

const UNIT_OPTIONS = [
  { value: "g", label: "g" },
  { value: "kg", label: "kg" },
  { value: "ml", label: "ml" },
  { value: "l", label: "l" },
];

const initialForm = {
  name: "",
  dosage: "",
  unit: "g",
  proteinPerDosage: "",
  caloriesPerDosage: "",
};

function toOptionalNumber(value) {
  if (value === "") {
    return null;
  }

  const number = Number(value);
  return Number.isNaN(number) ? null : number;
}

export default function App() {
  const [activeTab, setActiveTab] = useState("ingredients");
  const [form, setForm] = useState(initialForm);
  const [formErrors, setFormErrors] = useState([]);

  const { data, loading, error } = useQuery(INGREDIENTS_QUERY);

  const [createIngredient, { loading: isCreating }] = useMutation(
    CREATE_INGREDIENT_MUTATION,
    {
      refetchQueries: [{ query: INGREDIENTS_QUERY }],
    },
  );
  const [deleteIngredient, { loading: isDeleting }] = useMutation(
    DELETE_INGREDIENT_MUTATION,
    {
      refetchQueries: [{ query: INGREDIENTS_QUERY }],
    },
  );

  function updateField(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFormErrors([]);

    try {
      const result = await createIngredient({
        variables: {
          name: form.name,
          dosage: toOptionalNumber(form.dosage),
          unit: form.unit,
          proteinPerDosage: toOptionalNumber(form.proteinPerDosage),
          caloriesPerDosage: toOptionalNumber(form.caloriesPerDosage),
        },
      });

      const payload = result.data?.createIngredient;

      if (!payload?.ok) {
        setFormErrors(payload?.errors || ["Could not create ingredient."]);
        return;
      }

      setForm(initialForm);
    } catch (mutationError) {
      setFormErrors([mutationError.message]);
    }
  }

  async function handleDeleteIngredient(ingredient) {
    const confirmed = window.confirm(
      `Delete "${ingredient.name}"? This cannot be undone.`,
    );

    if (!confirmed) {
      return;
    }

    setFormErrors([]);

    try {
      const result = await deleteIngredient({
        variables: {
          id: ingredient.id,
        },
      });

      const payload = result.data?.deleteIngredient;

      if (!payload?.ok) {
        setFormErrors(payload?.errors || ["Could not delete ingredient."]);
      }
    } catch (deleteError) {
      setFormErrors([deleteError.message]);
    }
  }

  const ingredients = data?.ingredients || [];

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <h1>Meal Tracker</h1>
          <p>Track ingredients now, compose dishes later.</p>
        </div>
      </header>

      <nav className="tabs" aria-label="Main sections">
        <button
          className={activeTab === "ingredients" ? "tab active" : "tab"}
          type="button"
          onClick={() => setActiveTab("ingredients")}
        >
          Ingredients
        </button>
        <button
          className={activeTab === "dishes" ? "tab active" : "tab"}
          type="button"
          onClick={() => setActiveTab("dishes")}
        >
          Dishes
        </button>
      </nav>

      {activeTab === "ingredients" ? (
        <section className="workspace">
          <form className="ingredient-form" onSubmit={handleSubmit}>
            <h2>Add ingredient</h2>

            <label>
              Ingredient name
              <input
                name="name"
                type="text"
                value={form.name}
                onChange={updateField}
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
                onChange={updateField}
              />
            </label>

            <label>
              Reference unit
              <select name="unit" value={form.unit} onChange={updateField}>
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
                onChange={updateField}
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
                onChange={updateField}
              />
            </label>

            {formErrors.length > 0 ? (
              <div className="form-errors">
                {formErrors.map((formError) => (
                  <p key={formError}>{formError}</p>
                ))}
              </div>
            ) : null}

            <button className="primary-action" type="submit" disabled={isCreating}>
              {isCreating ? "Adding..." : "Add ingredient"}
            </button>
          </form>

          <section className="ingredient-list">
            <div className="section-heading">
              <h2>Ingredients</h2>
              <span>{ingredients.length}</span>
            </div>

            {loading ? <p className="muted">Loading ingredients...</p> : null}
            {error ? <p className="error-text">{error.message}</p> : null}

            {!loading && !error && ingredients.length === 0 ? (
              <p className="muted">No ingredients yet.</p>
            ) : null}

            {ingredients.length > 0 ? (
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
                      <td>
                        <button
                          className="secondary-action"
                          type="button"
                          disabled={isDeleting}
                          onClick={() => handleDeleteIngredient(ingredient)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : null}
          </section>
        </section>
      ) : (
        <section className="empty-state">
          <h2>Dishes</h2>
          <p>Dishes will be added after ingredients are ready.</p>
        </section>
      )}
    </main>
  );
}