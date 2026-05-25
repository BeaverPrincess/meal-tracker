import React, { useState } from "react";
import { useMutation, useQuery } from "@apollo/client";

import { INGREDIENTS_QUERY } from "../../graphql/ingredients";
import {
    CREATE_DISH_MUTATION,
    DELETE_DISH_MUTATION,
    DISHES_QUERY,
} from "../../graphql/dishes";
import { toOptionalNumber } from "../../utils/numbers";
import { DishDetails } from "./DishDetails";
import { DishForm, initialDishForm } from "./DishForm";
import { DishesTable } from "./DishesTable";

export function DishesView() {
    const [form, setForm] = useState(initialDishForm);
    const [formErrors, setFormErrors] = useState([]);
    const [selectedDishId, setSelectedDishId] = useState(null);

    const {
        data: ingredientsData,
        loading: ingredientsLoading,
        error: ingredientsError,
    } = useQuery(INGREDIENTS_QUERY);

    const {
        data: dishesData,
        loading: dishesLoading,
        error: dishesError,
    } = useQuery(DISHES_QUERY);

    const [createDish, { loading: isCreating }] = useMutation(
        CREATE_DISH_MUTATION,
        {
        refetchQueries: [{ query: DISHES_QUERY }],
        },
    );

    const [deleteDish, { loading: isDeleting }] = useMutation(
        DELETE_DISH_MUTATION,
        {
        refetchQueries: [{ query: DISHES_QUERY }],
        },
    );

    function updateField(event) {
        const { name, value } = event.target;
        setForm((currentForm) => ({
        ...currentForm,
        [name]: value,
        }));
    }

    function updateIngredientRow(index, field, value) {
        setForm((currentForm) => {
        const nextIngredients = currentForm.ingredients.map((row, rowIndex) => {
            if (rowIndex !== index) {
            return row;
            }

            if (field === "ingredientId") {
            const selectedIngredient = ingredients.find(
                (ingredient) => ingredient.id === value,
            );

            return {
                ...row,
                ingredientId: value,
                amount: selectedIngredient?.dosage?.toString() || "",
                unit: selectedIngredient?.unit || "",
                isCollapsed: false,
            };
            }

            return {
            ...row,
            [field]: value,
            };
        });

        return {
            ...currentForm,
            ingredients: nextIngredients,
        };
        });
    }

    function addIngredientRow() {
        setForm((currentForm) => ({
        ...currentForm,
        ingredients: [
            ...currentForm.ingredients.map((row) => ({
            ...row,
            isCollapsed: Boolean(row.ingredientId),
            })),
            { ingredientId: "", amount: "", unit: "", isCollapsed: false },
        ],
        }));
    }

    function toggleIngredientRow(index) {
        setForm((currentForm) => ({
        ...currentForm,
        ingredients: currentForm.ingredients.map((row, rowIndex) =>
            rowIndex === index
            ? { ...row, isCollapsed: !row.isCollapsed }
            : row,
        ),
        }));
    }

    function removeIngredientRow(index) {
        setForm((currentForm) => ({
        ...currentForm,
        ingredients: currentForm.ingredients.filter(
            (_, rowIndex) => rowIndex !== index,
        ),
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setFormErrors([]);

        try {
        const result = await createDish({
            variables: {
            name: form.name,
            notice: form.notice,
            ingredients: form.ingredients
                .filter((row) => row.ingredientId || row.amount || row.unit)
                .map((row) => ({
                    ingredientId: row.ingredientId,
                    amount: toOptionalNumber(row.amount),
                    unit: row.unit,
                })),
            },
        });

        const payload = result.data?.createDish;

        if (!payload?.ok) {
            setFormErrors(payload?.errors || ["Could not create dish."]);
            return;
        }

        setForm(initialDishForm);
        setSelectedDishId(payload.dish.id);
        } catch (mutationError) {
        setFormErrors([mutationError.message]);
        }
    }

    async function handleDeleteDish(dish) {
        const confirmed = window.confirm(
        `Delete "${dish.name}"? This cannot be undone.`,
        );

        if (!confirmed) {
        return;
        }

        setFormErrors([]);

        try {
        const result = await deleteDish({
            variables: {
            id: dish.id,
            },
        });

        const payload = result.data?.deleteDish;

        if (!payload?.ok) {
            setFormErrors(payload?.errors || ["Could not delete dish."]);
            return;
        }

        if (selectedDishId === dish.id) {
            setSelectedDishId(null);
        }
        } catch (deleteError) {
        setFormErrors([deleteError.message]);
        }
    }

    const ingredients = ingredientsData?.ingredients || [];
    const dishes = dishesData?.dishes || [];
    const loading = ingredientsLoading || dishesLoading;
    const error = ingredientsError || dishesError;
    const selectedDish = dishes.find((dish) => dish.id === selectedDishId);

    return (
        <section className="workspace">
        <DishForm
            form={form}
            ingredients={ingredients}
            errors={formErrors}
            isSubmitting={isCreating}
            onFieldChange={updateField}
            onIngredientRowChange={updateIngredientRow}
            onToggleIngredientRow={toggleIngredientRow}
            onAddIngredientRow={addIngredientRow}
            onRemoveIngredientRow={removeIngredientRow}
            onSubmit={handleSubmit}
        />

        <section className="ingredient-list">
            <div className="section-heading">
            <h2>Dishes</h2>
            <span>{dishes.length}</span>
            </div>

            {loading ? <p className="muted">Loading dishes...</p> : null}
            {error ? <p className="error-text">{error.message}</p> : null}

            {!loading && !error && dishes.length === 0 ? (
            <p className="muted">No dishes yet.</p>
            ) : null}

            <DishesTable
            dishes={dishes}
            isDeleting={isDeleting}
            selectedDishId={selectedDishId}
            onDeleteDish={handleDeleteDish}
            onSelectDish={setSelectedDishId}
            />

            {!loading && !error && dishes.length > 0 ? (
            <DishDetails dish={selectedDish} />
            ) : null}
        </section>
        </section>
    );
}
