from django.db import models
from backend.nutrition.models.ingredient import Ingredient

class Dish(models.Model):
    name = models.CharField(max_length=100)
    ingredients = models.ManyToManyField(Ingredient, through='DishIngredient')