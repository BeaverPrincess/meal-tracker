from graphene_django import DjangoObjectType

from nutrition.models import Ingredient


class IngredientType(DjangoObjectType):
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
