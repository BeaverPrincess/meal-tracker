from django.db import models
from nutrition.enums import Unit

class Ingredient(models.Model):
    name = models.CharField(max_length=100)
    dosage = models.FloatField(default=0)
    unit = models.CharField(max_length=10, choices=[(unit.value, unit.name) for unit in Unit])
    protein_per_unit = models.FloatField()
    carbs_per_unit = models.FloatField()
    fats_per_unit = models.FloatField()
    calories_per_unit = models.FloatField()
    
    