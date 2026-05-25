import React from "react";

function formatNumber(value) {
    return Number(value || 0).toLocaleString(undefined, {
        maximumFractionDigits: 2,
    });
}

export function DishesTable({
    dishes,
    isDeleting,
    selectedDishId,
    onDeleteDish,
    onSelectDish,
}) {
    if (dishes.length === 0) {
        return null;
    }

    return (
        <table>
        <thead>
            <tr>
            <th>Name</th>
            <th>Total protein</th>
            <th>Total calories</th>
            <th>Notice</th>
            <th aria-label="Actions"></th>
            </tr>
        </thead>
        <tbody>
            {dishes.map((dish) => (
            <tr
                className={dish.id === selectedDishId ? "selectable-row selected" : "selectable-row"}
                key={dish.id}
                onClick={() => onSelectDish(dish.id)}
                onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        onSelectDish(dish.id);
                    }
                }}
                role="button"
                tabIndex="0"
            >
                <td>{dish.name}</td>
                <td>{formatNumber(dish.totalProtein)}</td>
                <td>{formatNumber(dish.totalCalories)}</td>
                <td>{dish.notice || "-"}</td>
                <td className="row-actions">
                <button
                    className="danger-action"
                    type="button"
                    disabled={isDeleting}
                    onClick={(event) => {
                    event.stopPropagation();
                    onDeleteDish(dish);
                    }}
                    onKeyDown={(event) => {
                    event.stopPropagation();
                    }}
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
