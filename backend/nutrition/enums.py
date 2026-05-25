from enum import Enum

class Unit(str, Enum):
    GRAM = "g"
    KILOGRAM = "kg"
    MILLILITER = "ml"
    LITER = "l"
    
class CaloriePerSubstance(int, Enum):
    PROTEIN = 4
    CARBS = 4
    FATS = 9