import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { OrderPizzaComponent } from './order-pizza/order-pizza.component';
import { BuildPizzaComponent } from './build-pizza/build-pizza.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { CheckOutComponent } from './check-out/check-out.component';
import { ThankYouComponent } from './thank-you/thank-you.component';



const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'orderPizza', component: OrderPizzaComponent },
  { path: 'buildPizza', component: BuildPizzaComponent },
  { path: 'checkOut', component: CheckOutComponent },
  { path: 'thankYou', component: ThankYouComponent },
  { path: '**', component: PageNotFoundComponent },


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }