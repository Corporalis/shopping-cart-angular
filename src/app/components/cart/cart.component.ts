import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartProduct } from '../../models/cartProduct';
import { Product } from '../../models/product';
import { CartItemComponent } from '../cart-item/cart-item.component';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, CartItemComponent],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartComponent {
  @Input() cart: CartProduct[] | null = [];

  @Output()
  public removeProductEvent = new EventEmitter<number>();

  @Output()
  public addProductEvent = new EventEmitter<Product>();
}
