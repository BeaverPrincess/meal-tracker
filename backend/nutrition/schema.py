from typing import Optional

import graphene
from graphene_django import DjangoObjectType
from nutrition.enums import Unit
from nutrition.models import Ingredient
from typing import Any
from graphene import ResolveInfo
from django.db.models import QuerySet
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
        
class CreateIngredient(graphene.Mutation):
    ok = graphene.Boolean()
    errors = graphene.List(graphene.String)
    ingredient = graphene.Field(IngredientType)

    class Arguments:
        name = graphene.String()
        dosage = graphene.Float()
        unit = graphene.String()
        protein_per_dosage = graphene.Float()
        calories_per_dosage = graphene.Float()
    
    def __init__(
        self,
        ok: bool,
        errors: list[str],
        ingredient: Optional[Ingredient] = None,
    ) -> None:
        super().__init__()
        self.ok = ok
        self.errors = errors
        self.ingredient = ingredient
    
    @classmethod
    def mutate(
        cls,
        root : Any,
        info : ResolveInfo,
        name : str | None = None,
        dosage: float | None = None,
        unit: str | None = None,
        protein_per_dosage: float | None = None,
        calories_per_dosage: float | None = None,
    ):
        errors = []
        cleaned_name = name.strip() if name else ""

        if not cleaned_name:
            errors.append("Name is required.")

        if dosage is None:
            errors.append("Dosage is required.")
        elif dosage <= 0:
            errors.append("Dosage must be greater than 0.")

        if not unit:
            errors.append("Unit is required.")
        elif unit not in [unit_choice.value for unit_choice in Unit]:
            errors.append("Unit is invalid.")

        if protein_per_dosage is None:
            errors.append("Protein per dosage is required.")

        if calories_per_dosage is None:
            errors.append("Calories per dosage is required.")

        if cleaned_name and Ingredient.objects.filter(name__iexact=cleaned_name).exists():
            errors.append("Ingredient name must be unique.")

        if errors:
            return cls(ok=False, errors=errors, ingredient=None)

        ingredient = Ingredient.objects.create(
            name=cleaned_name,
            dosage=dosage,
            unit=unit,
            protein_per_dosage=protein_per_dosage,
            calories_per_dosage=calories_per_dosage,
            carbs_per_dosage=0,
            fats_per_dosage=0,
        )

        return cls(ok=True, errors=[], ingredient=ingredient)
    
class DeleteIngredient(graphene.Mutation):
    ok = graphene.Boolean()
    errors = graphene.List(graphene.String)
    deleted_id = graphene.ID()

    class Arguments:
        id = graphene.ID(required=True)
    
    def __init__(
        self,
        ok: bool,
        errors: list[str],
        deleted_id: Optional[str] = None,
    ) -> None:
        super().__init__()
        self.ok = ok
        self.errors = errors
        self.deleted_id = deleted_id

    @classmethod
    def mutate(cls, root: Any, info: ResolveInfo, id: str):
        try:
            ingredient = Ingredient.objects.get(pk=id)
        except Ingredient.DoesNotExist:
            return cls(
                ok=False,
                errors=["Ingredient does not exist."],
                deleted_id=None,
            )

        deleted_id = ingredient.pk
        ingredient.delete()

        return cls(
            ok=True,
            errors=[],
            deleted_id=deleted_id,
        )
    
    
class Query(graphene.ObjectType):
    ping = graphene.String()
    ingredients = graphene.List(IngredientType)

    def resolve_ping(self, info : ResolveInfo) -> str:
        return "pong"

    def resolve_ingredients(self, info : ResolveInfo) -> QuerySet[Ingredient]:
        return Ingredient.objects.order_by("name")


class Mutation(graphene.ObjectType):
    create_ingredient = CreateIngredient.Field()
    delete_ingredient = DeleteIngredient.Field()

schema = graphene.Schema(query=Query, mutation=Mutation)