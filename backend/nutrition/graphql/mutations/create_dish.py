from typing import Any, Optional

import graphene
from graphene import ResolveInfo

from nutrition.enums import Unit
from nutrition.graphql.types import DishType, IngredientType
from nutrition.models import Ingredient, DishIngredient, Dish
from django.db import transaction

class DishIngredientInput(graphene.InputObjectType):
    ingredient_id = graphene.ID(required=True)
    amount = graphene.Float()
    unit = graphene.String(required=True)


class CreateDish(graphene.Mutation):
    ok = graphene.Boolean()
    errors = graphene.List(graphene.String)
    dish = graphene.Field(DishType)

    class Arguments:
        name = graphene.String()
        notice = graphene.String()
        ingredients = graphene.List(DishIngredientInput)
        
    def __init__(
        self,
        ok: bool,
        errors: list[str],
        dish: Optional[Dish] = None,
    ) -> None:
        super().__init__()
        self.ok = ok
        self.errors = errors
        self.dish = dish
        
    @classmethod
    def mutate(
        cls,
        root: Any,
        info: ResolveInfo,
        name: str | None = None,
        notice: str | None = None,
        ingredients: list[DishIngredientInput] | None = None,
    ):
        errors = []
        cleaned_name = name.strip() if name else ""
        cleaned_notice = notice.strip() if notice else ""

        if not cleaned_name:
            errors.append("Name is required.")

        if cleaned_name and Dish.objects.filter(name__iexact=cleaned_name).exists():
            errors.append("Dish name must be unique.")

        if not ingredients:
            errors.append("Dish must contain at least one ingredient.")

        valid_units = [unit_choice.value for unit_choice in Unit]
        cleaned_rows = []
        seen_ingredient_ids = set()
        for index, row in enumerate(ingredients or [], start=1):
            ingredient_id = getattr(row, "ingredient_id", None)
            amount = getattr(row, "amount", None)
            unit = getattr(row, "unit", None)

            if ingredient_id in seen_ingredient_ids:
                errors.append(f"Ingredient row {index} is duplicated.")
                continue

            seen_ingredient_ids.add(ingredient_id)

            try:
                ingredient = Ingredient.objects.get(pk=ingredient_id)
            except Ingredient.DoesNotExist:
                errors.append(f"Ingredient row {index} does not exist.")
                continue

            if amount is None:
                errors.append(f"Amount is required for ingredient row {index}.")
            elif amount <= 0:
                errors.append(f"Amount must be greater than 0 for ingredient row {index}.")

            if not unit:
                errors.append(f"Unit is required for ingredient row {index}.")
            elif unit not in valid_units:
                errors.append(f"Unit is invalid for ingredient row {index}.")
            elif unit != ingredient.unit:
                errors.append(
                    f"Unit for {ingredient.name} must be {ingredient.unit}."
                )

            if amount is not None and amount > 0 and unit == ingredient.unit:
                cleaned_rows.append(
                    {
                        "ingredient": ingredient,
                        "amount": amount,
                        "unit": unit,
                    }
                )

        if errors:
            return cls(ok=False, errors=errors, dish=None)

        with transaction.atomic():
            dish = Dish.objects.create(
                name=cleaned_name,
                notice=cleaned_notice,
            )

            for row in cleaned_rows:
                DishIngredient.objects.create(
                    dish=dish,
                    ingredient=row["ingredient"],
                    amount=row["amount"],
                    unit=row["unit"],
                )

            dish._recalculate_totals()

        return cls(ok=True, errors=[], dish=dish)