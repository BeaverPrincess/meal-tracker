from django.db import models
from nutrition.models.ingredient import Ingredient
from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from django.db.models import Manager
    from nutrition.models.dish_ingredients import DishIngredient

class Dish(models.Model):
    if TYPE_CHECKING:
        dish_ingredients: "Manager[DishIngredient]"
    
    name = models.CharField(max_length=100)
    ingredients = models.ManyToManyField(Ingredient, through='DishIngredient')
    total_protein = models.FloatField(default=0)
    total_carbs = models.FloatField(default=0)
    total_fats = models.FloatField(default=0)
    total_calories = models.FloatField(default=0)
    
    def _recalculate_totals(self) -> None:
        total_protein = 0
        total_calories = 0
        
        for dish_ingredient in self.dish_ingredients.select_related("ingredient"):
            ingredient_amount = dish_ingredient.amount
            total_protein += ingredient_amount * dish_ingredient.ingredient.protein_per_unit
            total_calories += ingredient_amount * dish_ingredient.ingredient.calories_per_unit

        self.total_protein = total_protein
        self.total_calories = total_calories
        self.save(update_fields=["total_protein", "total_calories"])