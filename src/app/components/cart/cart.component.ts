import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { CartProduct } from '../../models/cartProduct';
import { Product } from '../../models/product';

@Component({
  selector: 'app-cart',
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
