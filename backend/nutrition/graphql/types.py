from typing import Any, cast

import graphene
from django.db.models import QuerySet
from graphene import ResolveInfo
from graphene_django import DjangoObjectType
from nutrition.models import Ingredient, Dish, DishIngredient


class IngredientType(DjangoObjectType):
    unit = graphene.String()

    class Meta:
        model = Ingredient
        fields = (
            "id",
            "name",
            "dosage",
            "unit",
            "protein_per_dosage",
            "carbs_per_dosage",
            "fats_per_dosage",
            "calories_per_dosage",
        )
    
    @staticmethod
    def resolve_unit(parent: Ingredient, info: ResolveInfo) -> str:
        return cast(str, parent.unit)


class DishIngredientType(DjangoObjectType):
    unit = graphene.String()
    protein = graphene.Float()
    calories = graphene.Float()

    class Meta:
        model = DishIngredient
        fields = (
            "id",
            "ingredient",
            "amount",
            "unit",
        )

    @staticmethod
    def resolve_unit(parent: DishIngredient, info: ResolveInfo) -> str:
        return cast(str, parent.unit)

    @staticmethod
    def resolve_protein(parent: DishIngredient, info: ResolveInfo) -> float:
        amount = cast(float, parent.amount)
        ingredient = cast(Ingredient, parent.ingredient)
        multiplier = amount / cast(float, ingredient.dosage)
        return multiplier * cast(float, ingredient.protein_per_dosage)

    @staticmethod
    def resolve_calories(parent: DishIngredient, info: ResolveInfo) -> float:
        amount = cast(float, parent.amount)
        ingredient = cast(Ingredient, parent.ingredient)
        multiplier = amount / cast(float, ingredient.dosage)
        return multiplier * cast(float, ingredient.calories_per_dosage)


class DishType(DjangoObjectType):
    dish_ingredients = graphene.List(DishIngredientType)

    class Meta:
        model = Dish
        fields = (
            "id",
            "name",
            "dish_ingredients",
            "total_protein",
            "total_carbs",
            "total_fats",
            "total_calories",
            "notice",
        )

    @staticmethod
    def resolve_dish_ingredients(
        parent: Dish,
        info: ResolveInfo,
    ) -> QuerySet[DishIngredient]:
        dish_ingredients = cast(Any, parent.dish_ingredients)
        return dish_ingredients.select_related("ingredient").order_by(
            "ingredient__name",
        )
