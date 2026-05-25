from typing import Any, Optional

import graphene
from graphene import ResolveInfo

from nutrition.models import Ingredient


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
            return cls(ok=False, errors=["Ingredient does not exist."], deleted_id=None,)

        deleted_id = ingredient.pk
        ingredient.delete()

        return cls(ok=True, errors=[], deleted_id=deleted_id)
