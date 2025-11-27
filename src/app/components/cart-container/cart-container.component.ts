import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { CartProduct } from '../../models/cartProduct';
import { Product } from '../../models/product';
import { State } from '../../models/state';
import { selectCartProducts } from '../../store/cart/selectors/cart.selectors';
import {
  addToCart,
  removeFromCart,
} from '../../store/product/actions/product.actions';
import { CartComponent } from '../cart/cart.component';

@Component({
  selector: 'app-cart-container',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CommonModule, CartComponent],
  template: `<app-cart
    [cart]="cart$ | async"
    (removeProductEvent)="removeProductFromCart($event)"
    (addProductEvent)="addProductFromCart($event)"
  />`,
})
export class CartContainerComponent {
  cart$: Observable<CartProduct[]>;

  constructor(private store: Store<State>) {
    this.cart$ = this.store.select(selectCartProducts);
  }

  removeProductFromCart(productId: number): void {
    this.store.dispatch(removeFromCart({ productId }));
  }

  addProductFromCart(product: Product): void {
    this.store.dispatch(addToCart({ product }));
  }
}
