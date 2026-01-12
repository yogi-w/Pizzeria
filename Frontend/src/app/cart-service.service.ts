import { Injectable } from '@angular/core';
import { Ingredient } from './models/ingredient';
import { Pizza } from './models/pizza';

@Injectable({
  providedIn: 'root'
})
export class CartServiceService {

  quantity = 1;
  cartPizzas: Pizza[] = [];
  cartIngredients: Ingredient[] = [];
  totalCost = 0;

  removeFromCart(pizza: Pizza): void {
    this.cartPizzas = this.cartPizzas.filter(
      p => p.id !== pizza.id
    );
  }

  addIntoCart(pizza: Pizza): void {
    this.cartPizzas.push(pizza);
  }

  ingredientsChange(ing: Ingredient): number {

    if (ing.isSelected) {
      const exists = this.cartIngredients.some(
        item => item.id === ing.id
      );

      if (!exists) {
        this.cartIngredients.push(ing);
      }
    } else {
      this.cartIngredients = this.cartIngredients.filter(
        item => item.id !== ing.id
      );
    }

    this.totalCost = this.cartIngredients.reduce(
      (sum, item) => sum + item.price,
      0
    );

    return this.totalCost;
  }
}
