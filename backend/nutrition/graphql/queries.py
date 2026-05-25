import graphene
from django.db.models import QuerySet
from graphene import ResolveInfo

from nutrition.graphql.types import IngredientType
from nutrition.models import Ingredient


class Query(graphene.ObjectType):
    ping = graphene.String()
    ingredients = graphene.List(IngredientType)

    def resolve_ping(self, info: ResolveInfo) -> str:
        return "pong"

    def resolve_ingredients(self, info: ResolveInfo) -> QuerySet[Ingredient]:
        return Ingredient.objects.order_by("name")
