from typing import Any, Type
from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver
from models import DishIngredient


@receiver(post_save, sender=DishIngredient)
def update_dish_totals_on_save(
    sender: Type[DishIngredient],
    instance: DishIngredient,
    created: bool,
    **kwargs: Any,
) -> None:
    instance.dish._recalculate_totals()


@receiver(post_delete, sender=DishIngredient)
def update_dish_totals_on_delete(
    sender: Type[DishIngredient],
    instance: DishIngredient,
    **kwargs: Any,
) -> None:
    instance.dish._recalculate_totals()