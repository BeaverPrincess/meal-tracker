import graphene

from nutrition.graphql.mutations import Mutation
from nutrition.graphql.queries import Query

schema = graphene.Schema(query=Query, mutation=Mutation)
