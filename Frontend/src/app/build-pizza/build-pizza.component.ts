import { Component, OnInit } from '@angular/core';
import { PizzeriaServiceService } from '../pizzeria-service.service';
import { CartServiceService } from '../cart-service.service';
import { Ingredient } from '../models/ingredient';



@Component({
  selector: 'app-build-pizza',
  templateUrl: './build-pizza.component.html',
  styleUrls: ['./build-pizza.component.css']
})
export class BuildPizzaComponent implements OnInit {


  constructor(private ps: PizzeriaServiceService, public cs: CartServiceService) { }

  ingredients: Ingredient[] = []

  ngOnInit(): void {
    this.getIngredients()
  }


  getIngredients(): void {
    this.ps.getIngredients().subscribe((res: Ingredient[]) => {
      this.ingredients = res.map((ingredient) => ({
        ...ingredient,

        isSelected: this.cs.cartIngredients.some(
          cartIngredients => cartIngredients.id === ingredient.id
        )
      }))


    })
  }



  ingredientChange(ing: Ingredient): void {
    this.cs.ingredientsChange(ing)
  }


}
