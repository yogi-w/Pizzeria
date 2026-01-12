import { Component, OnInit } from '@angular/core';
import { CartServiceService } from '../cart-service.service';
import { Pizza } from '../models/pizza';

@Component({
  selector: 'app-check-out',
  templateUrl: './check-out.component.html',
  styleUrls: ['./check-out.component.css']
})
export class CheckOutComponent implements OnInit {



  constructor(public cs: CartServiceService) { }



  ngOnInit() {

    
    this.getpizzaCost();
    this.getTotalPrice()

  }

  deletePizza(pizza: Pizza) {
    this.cs.removeFromCart(pizza)
    this.getpizzaCost()
    this.getTotalPrice()

  }

  addOne(pizza: Pizza) {
    pizza.quantity++
    this.getpizzaCost()
    this.getTotalPrice()


  }

  removeOne(pizza: Pizza) {
    if (pizza.quantity <= 1) {

      this.cs.removeFromCart(pizza)

    }
    else {
      pizza.quantity--
    }
    this.getpizzaCost()
    this.getTotalPrice()


  }

  totalPizzaCost = 0

  getpizzaCost() {

    this.totalPizzaCost = 0
    for (const p of this.cs.cartPizzas) {
      this.totalPizzaCost += (p?.quantity ?? 1) * p.price
      
    }

    this.getTotalPrice()


  }

  totalCost = 0

  getTotalPrice() {
    this.totalCost = 0
    this.totalCost = this.cs.totalCost + this.totalPizzaCost
  }

  clear(){
    this.cs.cartPizzas = []
    this.cs.cartIngredients = []
  }

orderPlaced = false

  pay(){
    this.orderPlaced = true
    this.clear()
  }


}
