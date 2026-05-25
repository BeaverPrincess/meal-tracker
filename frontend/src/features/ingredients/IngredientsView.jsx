import React, { useState } from "react";
import { useMutation, useQuery } from "@apollo/client";

import {
  CREATE_INGREDIENT_MUTATION,
  DELETE_INGREDIENT_MUTATION,
  INGREDIENTS_QUERY,
} from "../../graphql/ingredients";
import { toOptionalNumber } from "../../utils/numbers";
import {
  IngredientForm,
  initialIngredientForm,
} from "./IngredientForm";
import { IngredientsTable } from "./IngredientsTable";

export function IngredientsView() {
  const [form, setForm] = useState(initialIngredientForm);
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

      setForm(initialIngredientForm);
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
    <section className="workspace">
      <IngredientForm
        form={form}
        errors={formErrors}
        isSubmitting={isCreating}
        onChange={updateField}
        onSubmit={handleSubmit}
      />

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

        <IngredientsTable
          ingredients={ingredients}
          isDeleting={isDeleting}
          onDeleteIngredient={handleDeleteIngredient}
        />
      </section>
    </section>
  );
}
