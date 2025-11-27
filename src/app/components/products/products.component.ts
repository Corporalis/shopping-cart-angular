import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Product } from '../../models/product';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponent {
  products = input<Product[] | null>([]);

  addProductEvent = output<Product>();

  addProduct(product: Product): void {
    this.addProductEvent.emit(product);
  }
}
