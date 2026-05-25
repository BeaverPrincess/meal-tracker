import React from "react";
import { UNIT_OPTIONS } from "../../constants/units";

export const initialDishForm = {
name: "",
notice: "",
ingredients: [{ ingredientId: "", amount: "", unit: "", isCollapsed: false }],
};

export function DishForm({
    form,
    ingredients,
    errors,
    isSubmitting,
    onFieldChange,
    onIngredientRowChange,
    onToggleIngredientRow,
    onAddIngredientRow,
    onRemoveIngredientRow,
    onSubmit,
}) {
    return (
        <form className="ingredient-form" onSubmit={onSubmit}>
        <h2>Add dish</h2>

        <label>
            Dish name
            <input
            name="name"
            type="text"
            value={form.name}
            onChange={onFieldChange}
            />
        </label>

        <label>
            Notice
            <textarea
            name="notice"
            rows="4"
            value={form.notice}
            onChange={onFieldChange}
            />
        </label>

        <div className="dish-ingredients">
            {form.ingredients.map((row, index) => {
            const selectedIngredient = ingredients.find(
                (ingredient) => ingredient.id === row.ingredientId,
            );
            const ingredientName = selectedIngredient?.name || "Choose ingredient";

            if (row.isCollapsed) {
                return (
                <div className="dish-ingredient-row collapsed" key={index}>
                    <button
                    className="collapsed-ingredient"
                    type="button"
                    onClick={() => onToggleIngredientRow(index)}
                    >
                    <span>{ingredientName}</span>
                    </button>

                    <button
                    className="danger-action compact"
                    type="button"
                    onClick={() => onRemoveIngredientRow(index)}
                    >
                    Remove
                    </button>
                </div>
                );
            }

            return (
                <div className="dish-ingredient-row" key={index}>
                {selectedIngredient ? (
                    <button
                    className="collapse-action"
                    type="button"
                    onClick={() => onToggleIngredientRow(index)}
                    >
                    Collapse
                    </button>
                ) : null}

                <label>
                    Ingredient
                    <select
                    value={row.ingredientId}
                    onChange={(event) =>
                        onIngredientRowChange(index, "ingredientId", event.target.value)
                    }
                    >
                    <option value="">Choose ingredient</option>
                    {ingredients.map((ingredient) => (
                        <option key={ingredient.id} value={ingredient.id}>
                        {ingredient.name}
                        </option>
                    ))}
                    </select>
                </label>

                <label>
                    Amount
                    <input
                    type="number"
                    min="0"
                    step="any"
                    value={row.amount}
                    onChange={(event) =>
                        onIngredientRowChange(index, "amount", event.target.value)
                    }
                    />
                </label>

                <label>
                    Unit
                    <select
                        value={row.unit}
                        onChange={(event) =>
                        onIngredientRowChange(index, "unit", event.target.value)
                        }
                    >
                        <option value="">Choose unit</option>
                        {UNIT_OPTIONS.map((unit) => (
                        <option key={unit.value} value={unit.value}>
                            {unit.label}
                        </option>
                        ))}
                    </select>
                </label>

                {form.ingredients.length > 1 ? (
                    <button
                    className="danger-action"
                    type="button"
                    onClick={() => onRemoveIngredientRow(index)}
                    >
                    Remove
                    </button>
                ) : null}
                </div>
            );
            })}

            <button type="button" onClick={onAddIngredientRow}>
            Add ingredient
            </button>
        </div>

        {errors.length > 0 ? (
            <div className="form-errors">
            {errors.map((error) => (
                <p key={error}>{error}</p>
            ))}
            </div>
        ) : null}

        <button className="primary-action" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Adding..." : "Add dish"}
        </button>
        </form>
    );
}
