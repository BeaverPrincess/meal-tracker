import { gql } from "@apollo/client";

export const DISHES_QUERY = gql`
    query Dishes {
        dishes {
            id
            name
            notice
            totalProtein
            totalCalories
            dishIngredients {
                id
                amount
                unit
                protein
                calories
                ingredient {
                    id
                    name
                }
            }
        }
    }
`;

export const CREATE_DISH_MUTATION = gql`
    mutation CreateDish(
        $name: String
        $notice: String
        $ingredients: [DishIngredientInput]
    ) {
        createDish(
        name: $name
        notice: $notice
        ingredients: $ingredients
        ) {
        ok
        errors
        dish {
            id
            name
            notice
            totalProtein
            totalCalories
            dishIngredients {
                id
                amount
                unit
                protein
                calories
                ingredient {
                    id
                    name
                }
            }
        }
        }
    }
`;

export const DELETE_DISH_MUTATION = gql`
    mutation DeleteDish($id: ID!) {
        deleteDish(id: $id) {
            ok
            errors
            deletedId
        }
    }
`;
