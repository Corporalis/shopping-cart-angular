import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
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
export class CartItemComponent implements OnChanges {
  private currentQuantity = 10;

  @Input() product!: CartProduct;

  @Output()
  public removeEvent = new EventEmitter<number>();

  @Output()
  public addEvent = new EventEmitter<Product>();

  constructor(private formBuilder: FormBuilder) {}

  form: FormGroup = this.formBuilder.group({
    quantity: [this.product?.quantity ?? 0, Validators.required],
  });

  ngOnChanges({
    product: {
      currentValue: { quantity },
    },
  }: SimpleChanges) {
    this.form.patchValue({ quantity: quantity });
    this.currentQuantity = quantity;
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
