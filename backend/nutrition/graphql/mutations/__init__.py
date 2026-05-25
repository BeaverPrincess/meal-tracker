import graphene

from nutrition.graphql.mutations.create_ingredient import CreateIngredient
from nutrition.graphql.mutations.delete_ingredient import DeleteIngredient


class Mutation(graphene.ObjectType):
    create_ingredient = CreateIngredient.Field()
    delete_ingredient = DeleteIngredient.Field()
