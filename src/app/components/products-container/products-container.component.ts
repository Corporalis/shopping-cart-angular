import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Product } from '../../models/product';
import { State } from '../../models/state';
import {
  addToCart,
  loadProducts,
} from '../../store/product/actions/product.actions';
import { selectAllProducts } from '../../store/product/selectors/product.selectors';
import { ProductsComponent } from '../products/products.component';

@Component({
  selector: 'app-products-container',
  standalone: true,
  imports: [CommonModule, ProductsComponent],
  template: `<app-products
    [products]="products$ | async"
    (addProductEvent)="addProductToCart($event)"
  />`,
})
export class ProductsContainerComponent implements OnInit {
  products$: Observable<Product[]>;

  constructor(private store: Store<State>) {
    this.products$ = this.store.select(selectAllProducts);
  }

  ngOnInit(): void {
    this.store.dispatch(loadProducts());
  }

  addProductToCart(product: Product): void {
    this.store.dispatch(addToCart({ product }));
  }
}
