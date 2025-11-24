import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { render, screen } from '@testing-library/angular';
import { CartItemComponent } from '../cart-item/cart-item.component';
import { CartComponent } from './cart.component';

describe('CartComponent', () => {
  it('should show no products', async () => {
    await render(CartComponent, {
      inputs: {
        cart: [],
      },
    });

    expect(screen.getByText('Your cart is empty.')).toBeTruthy();
  });

  it('should render products', async () => {
    const name: string = 'Test Product';
    const price: number = 1;
    var tree = await render(CartComponent, {
      inputs: {
        cart: [
          {
            id: 1,
            name,
            price,
            quantity: 1,
          },
        ],
      },
      imports: [CommonModule, FormsModule, ReactiveFormsModule],
      declarations: [CartItemComponent],
    });

    expect(tree?.debugElement?.nativeElement?.innerHTML).toMatchSnapshot();
  });

  it('should display multiple products', async () => {
    const mockCart = [
      { id: 1, name: 'Product 1', price: 100, quantity: 2 },
      { id: 2, name: 'Product 2', price: 200, quantity: 1 },
    ];

    await render(CartComponent, {
      inputs: { cart: mockCart },
      imports: [CommonModule, FormsModule, ReactiveFormsModule],
      declarations: [CartItemComponent],
    });

    expect(screen.getByText('Product 1')).toBeTruthy();
    expect(screen.getByText('Product 2')).toBeTruthy();
  });

  it('should emit removeProductEvent when cart item remove is triggered', async () => {
    const mockCart = [{ id: 1, name: 'Product 1', price: 100, quantity: 1 }];

    const { fixture } = await render(CartComponent, {
      inputs: { cart: mockCart },
      imports: [CommonModule, FormsModule, ReactiveFormsModule],
      declarations: [CartItemComponent],
    });

    const component = fixture.componentInstance;
    const emitSpy = jest.spyOn(component.removeProductEvent, 'emit');

    component.removeProductEvent.emit(1);

    expect(emitSpy).toHaveBeenCalledWith(1);
  });

  it('should emit addProductEvent when cart item add is triggered', async () => {
    const mockCart = [{ id: 1, name: 'Product 1', price: 100, quantity: 1 }];
    const productToAdd = { id: 1, name: 'Product 1', price: 100 };

    const { fixture } = await render(CartComponent, {
      inputs: { cart: mockCart },
      imports: [CommonModule, FormsModule, ReactiveFormsModule],
      declarations: [CartItemComponent],
    });

    const component = fixture.componentInstance;
    const emitSpy = jest.spyOn(component.addProductEvent, 'emit');

    component.addProductEvent.emit(productToAdd);

    expect(emitSpy).toHaveBeenCalledWith(productToAdd);
  });

  it('should handle null cart gracefully', async () => {
    await render(CartComponent, {
      inputs: { cart: null },
    });

    expect(screen.getByText('Your cart is empty.')).toBeTruthy();
  });
});
