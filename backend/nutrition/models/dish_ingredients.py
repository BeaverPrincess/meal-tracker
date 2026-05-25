from django.db import models
from nutrition.models.ingredient import Ingredient
from nutrition.models.dish import Dish
from nutrition.enums import Unit

class DishIngredient(models.Model):
    dish = models.ForeignKey(Dish, on_delete=models.CASCADE)
    ingredient = models.ForeignKey(Ingredient, on_delete=models.CASCADE)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    unit = models.CharField(max_length=10, choices=[(unit.value, unit.name) for unit in Unit])