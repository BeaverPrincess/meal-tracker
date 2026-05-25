from django.db import models
from nutrition.models.ingredient import Ingredient
from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from django.db.models import Manager
    from nutrition.models.dish_ingredients import DishIngredient

class Dish(models.Model):
    if TYPE_CHECKING:
        dish_ingredients: "Manager[DishIngredient]"
    
    name = models.CharField(max_length=100, unique=True)
    ingredients = models.ManyToManyField(Ingredient, through='DishIngredient')
    total_protein = models.FloatField(default=0)
    total_carbs = models.FloatField(default=0)
    total_fats = models.FloatField(default=0)
    total_calories = models.FloatField(default=0)
    notice = models.TextField(blank=True, default="")
    
    def _recalculate_totals(self) -> None:
        total_protein = 0
        total_calories = 0
        
        for dish_ingredient in self.dish_ingredients.select_related("ingredient").all():
            multiplier = dish_ingredient.amount / dish_ingredient.ingredient.dosage
            total_protein += multiplier * dish_ingredient.ingredient.protein_per_dosage
            total_calories += multiplier * dish_ingredient.ingredient.calories_per_dosage

        self.total_protein = total_protein
        self.total_calories = total_calories
        self.save(update_fields=["total_protein", "total_calories"])
    
    def __str__(self) -> str:
        return self.name