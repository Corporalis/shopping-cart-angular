import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  effect,
  input,
  output,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CartProduct } from '../../models/cartProduct';
import { Product } from '../../models/product';

@Component({
  selector: 'app-cart-item',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './cart-item.component.html',
  styleUrl: './cart-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartItemComponent {
  private currentQuantity = 10;

  product = input.required<CartProduct>();

  removeEvent = output<number>();

  addEvent = output<Product>();

  form: FormGroup;

  constructor(private formBuilder: FormBuilder) {
    this.form = this.formBuilder.group({
      quantity: [0, Validators.required],
    });

    effect(() => {
      const product = this.product();
      if (product) {
        this.form.patchValue({ quantity: product.quantity });
        this.currentQuantity = product.quantity;
      }
    });
  }

  remove(productId: number): void {
    this.removeEvent.emit(productId);
  }

  add(product: Product): void {
    this.addEvent.emit(product);
  }

  update = ({ target }: Event, product: Product) => {
    const { value } = target as HTMLInputElement;
    const quantity = parseInt(value);

    if (quantity < this.currentQuantity) {
      this.remove(product.id);
    } else {
      this.add(product);
    }
  };
}
