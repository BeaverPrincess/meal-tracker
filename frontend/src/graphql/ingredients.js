import { gql } from "@apollo/client";

export const INGREDIENTS_QUERY = gql`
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

export const CREATE_INGREDIENT_MUTATION = gql`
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

export const DELETE_INGREDIENT_MUTATION = gql`
  mutation DeleteIngredient($id: ID!) {
    deleteIngredient(id: $id) {
      ok
      errors
      deletedId
    }
  }
`;
