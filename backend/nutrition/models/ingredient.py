from django.db import models
from nutrition.enums import Unit

class Ingredient(models.Model):
    name = models.CharField(max_length=100, unique=True)
    dosage = models.FloatField()
    unit = models.CharField(
        max_length=10,
        choices=[(unit.value, unit.name) for unit in Unit],
    )
    protein_per_dosage = models.FloatField()
    carbs_per_dosage = models.FloatField(default=0)
    fats_per_dosage = models.FloatField(default=0)
    calories_per_dosage = models.FloatField()

    def __str__(self) -> str:
        return self.name
    