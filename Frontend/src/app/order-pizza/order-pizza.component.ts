import { Component, OnInit } from '@angular/core';
import { PizzeriaServiceService } from '../pizzeria-service.service';
import { CartServiceService } from '../cart-service.service';
import { Pizza } from '../models/pizza';

@Component({
  selector: 'app-order-pizza',
  templateUrl: './order-pizza.component.html',
  styleUrls: ['./order-pizza.component.css']
})
export class OrderPizzaComponent implements OnInit {

  constructor(private ps: PizzeriaServiceService, private cs: CartServiceService) { }

  pizzas: Pizza[] = [];

  ngOnInit(): void {
    this.getPizzas();
  }

  getPizzas() {
    this.ps.getPizzas().subscribe((res: Pizza[]) => {
      this.pizzas = res.map((pizza: Pizza) => ({
        ...pizza,
        isAdded: this.cs.cartPizzas.some(cartPizzas => cartPizzas.id === pizza.id),
        quantity: this.cs.quantity
      }));
    });
  }

  btnClick(pizza: Pizza) {
    if (pizza.isAdded) {
      this.cs.removeFromCart(pizza);
    } else {
      this.cs.addIntoCart(pizza);
    }

    pizza.isAdded = !pizza.isAdded;
  }
}
