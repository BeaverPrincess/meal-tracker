import graphene
from graphene_django import DjangoObjectType
from nutrition.models import Ingredient, Dish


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
    
    def resolve_unit(self, info):
        return self.unit

class DishType(DjangoObjectType):
    class Meta:
        model = Dish
        fields = (
            "id",
            "name",
            "ingredients",
            "total_protein",
            "total_carbs",
            "total_fats",
            "total_calories",
            "notice",
        )
