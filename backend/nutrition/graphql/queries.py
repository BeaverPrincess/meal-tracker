import graphene
from django.db.models import QuerySet
from graphene import ResolveInfo

from nutrition.graphql.types import DishType, IngredientType
from nutrition.models import Ingredient, Dish


class Query(graphene.ObjectType):
    ping = graphene.String()
    ingredients = graphene.List(IngredientType)
    dishes = graphene.List(DishType)

    def resolve_ping(self, info: ResolveInfo) -> str:
        return "pong"

    def resolve_ingredients(self, info: ResolveInfo) -> QuerySet[Ingredient]:
        return Ingredient.objects.order_by("name")
    
    def resolve_dishes(self, info: ResolveInfo) -> QuerySet[Dish]:
        return Dish.objects.prefetch_related(
            "dish_ingredients__ingredient",
        ).order_by("name")
