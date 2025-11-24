import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { render, screen } from '@testing-library/angular';
import { CartItemComponent } from './cart-item.component';

describe('CartItemComponent', () => {
  it('should show a products', async () => {
    const name: string = 'Test Product';
    const price: number = 1;
    const quantity: number = 3;

    await render(CartItemComponent, {
      inputs: {
        product: {
          id: 1,
          name,
          price,
          quantity,
        },
      },
      imports: [CommonModule, FormsModule, ReactiveFormsModule],
    });

    expect(screen.getByText(name)).toBeTruthy();
    expect(screen.getByText(`$${price}.00`)).toBeTruthy();
  });

  it('should emit remove event when remove is called', async () => {
    const product = { id: 1, name: 'Test Product', price: 100, quantity: 1 };
    const { fixture } = await render(CartItemComponent, {
      inputs: { product },
      imports: [CommonModule, FormsModule, ReactiveFormsModule],
    });

    const component = fixture.componentInstance;
    const emitSpy = jest.spyOn(component.removeEvent, 'emit');

    component.remove(product.id);

    expect(emitSpy).toHaveBeenCalledWith(product.id);
  });

  it('should emit add event when add is called', async () => {
    const product = { id: 1, name: 'Test Product', price: 100, quantity: 1 };
    const { fixture } = await render(CartItemComponent, {
      inputs: { product },
      imports: [CommonModule, FormsModule, ReactiveFormsModule],
    });

    const component = fixture.componentInstance;
    const emitSpy = jest.spyOn(component.addEvent, 'emit');

    component.add(product);

    expect(emitSpy).toHaveBeenCalledWith(product);
  });

  it('should update form value on product changes', async () => {
    const product = { id: 1, name: 'Test Product', price: 100, quantity: 2 };
    const { fixture } = await render(CartItemComponent, {
      inputs: { product },
      imports: [CommonModule, FormsModule, ReactiveFormsModule],
    });

    const component = fixture.componentInstance;
    expect(component.form.value.quantity).toBe(2);

    const newProduct = { ...product, quantity: 5 };
    component.product = newProduct;
    component.ngOnChanges({
      product: {
        currentValue: newProduct,
        previousValue: product,
        firstChange: false,
        isFirstChange: () => false,
      },
    });

    expect(component.form.value.quantity).toBe(5);
  });

  it('should call remove when quantity is decreased', async () => {
    const product = { id: 1, name: 'Test Product', price: 100, quantity: 5 };
    const { fixture } = await render(CartItemComponent, {
      inputs: { product },
      imports: [CommonModule, FormsModule, ReactiveFormsModule],
    });

    const component = fixture.componentInstance;
    const removeSpy = jest.spyOn(component, 'remove');

    const event = {
      target: { value: '3' },
    } as unknown as Event;

    component.update(event, product);

    expect(removeSpy).toHaveBeenCalledWith(product.id);
  });

  it('should call add when quantity is increased', async () => {
    const product = { id: 1, name: 'Test Product', price: 100, quantity: 5 };
    const { fixture } = await render(CartItemComponent, {
      inputs: { product },
      imports: [CommonModule, FormsModule, ReactiveFormsModule],
    });

    const component = fixture.componentInstance;
    const addSpy = jest.spyOn(component, 'add');

    const event = {
      target: { value: '7' },
    } as unknown as Event;

    component.update(event, product);

    expect(addSpy).toHaveBeenCalledWith(product);
  });
});
