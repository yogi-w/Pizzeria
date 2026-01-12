import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Ingredient } from './models/ingredient';
import { Pizza } from './models/pizza';

@Injectable({
  providedIn: 'root'
})
export class PizzeriaServiceService {



  private url = 'http://localhost:3000'

  constructor(private http: HttpClient) { }

  getPizzas(): Observable<Pizza[]> {
    return this.http.get<Pizza[]>(`${this.url}/pizzas`)
  }

  getIngredients(): Observable<Ingredient[]> {
    return this.http.get<Ingredient[]>(`${this.url}/ingredients`)
  }


}
