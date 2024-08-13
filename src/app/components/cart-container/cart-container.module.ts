import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CartItemComponent } from '../cart-item/cart-item.component';
import { CartComponent } from '../cart/cart.component';

@NgModule({
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  declarations: [CartComponent, CartItemComponent],
  exports: [CartComponent, CartItemComponent],
})
export class CartContainerModule {}
