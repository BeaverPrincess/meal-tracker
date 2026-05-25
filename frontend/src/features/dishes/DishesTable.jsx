import React from "react";

export function DishesTable({ dishes }) {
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
            </tr>
        </thead>
        <tbody>
            {dishes.map((dish) => (
            <tr key={dish.id}>
                <td>{dish.name}</td>
                <td>{dish.totalProtein}</td>
                <td>{dish.totalCalories}</td>
                <td>{dish.notice || "-"}</td>
            </tr>
            ))}
        </tbody>
        </table>
    );
}