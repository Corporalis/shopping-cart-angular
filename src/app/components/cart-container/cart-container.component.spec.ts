import { TestBed } from '@angular/core/testing';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { render, screen } from '@testing-library/angular';
import { selectCartProducts } from '../../store/cart/selectors/cart.selectors';
import {
  addToCart,
  removeFromCart,
} from '../../store/product/actions/product.actions';
import { CartItemComponent } from '../cart-item/cart-item.component';
import { CartContainerComponent } from './cart-container.component';
import { CartContainerModule } from './cart-container.module';

describe('CartContainerComponent', () => {
  it('should render no items', async () => {
    await render(CartContainerComponent, {
      providers: [
        provideMockStore({
          selectors: [
            {
              selector: selectCartProducts,
              value: [],
            },
          ],
        }),
      ],
      imports: [CartContainerModule],
      declarations: [CartItemComponent],
    });

    expect(screen.getByText('Your cart is empty.')).toBeTruthy();
  });

  it('should render cart items when cart has products', async () => {
    const mockCart = [
      { id: 1, name: 'Product 1', price: 100, quantity: 2 },
      { id: 2, name: 'Product 2', price: 200, quantity: 1 },
    ];

    await render(CartContainerComponent, {
      providers: [
        provideMockStore({
          selectors: [
            {
              selector: selectCartProducts,
              value: mockCart,
            },
          ],
        }),
      ],
      imports: [CartContainerModule],
      declarations: [CartItemComponent],
    });

    expect(screen.getByText('Product 1')).toBeTruthy();
    expect(screen.getByText('Product 2')).toBeTruthy();
  });

  it('should dispatch removeFromCart action when remove button is clicked', async () => {
    const mockCart = [{ id: 1, name: 'Product 1', price: 100, quantity: 1 }];

    const { fixture } = await render(CartContainerComponent, {
      providers: [
        provideMockStore({
          selectors: [
            {
              selector: selectCartProducts,
              value: mockCart,
            },
          ],
        }),
      ],
      imports: [CartContainerModule],
      declarations: [CartItemComponent],
    });

    const store = TestBed.inject(MockStore);
    const dispatchSpy = jest.spyOn(store, 'dispatch');

    const component = fixture.componentInstance;
    component.removeProductFromCart(1);

    expect(dispatchSpy).toHaveBeenCalledWith(removeFromCart({ productId: 1 }));
  });

  it('should dispatch addToCart action when add button is clicked', async () => {
    const mockCart = [{ id: 1, name: 'Product 1', price: 100, quantity: 1 }];
    const productToAdd = { id: 1, name: 'Product 1', price: 100 };

    const { fixture } = await render(CartContainerComponent, {
      providers: [
        provideMockStore({
          selectors: [
            {
              selector: selectCartProducts,
              value: mockCart,
            },
          ],
        }),
      ],
      imports: [CartContainerModule],
      declarations: [CartItemComponent],
    });

    const store = TestBed.inject(MockStore);
    const dispatchSpy = jest.spyOn(store, 'dispatch');

    const component = fixture.componentInstance;
    component.addProductFromCart(productToAdd);

    expect(dispatchSpy).toHaveBeenCalledWith(
      addToCart({ product: productToAdd })
    );
  });

  it('should select cart products from store on init', async () => {
    const { fixture } = await render(CartContainerComponent, {
      providers: [
        provideMockStore({
          selectors: [
            {
              selector: selectCartProducts,
              value: [],
            },
          ],
        }),
      ],
      imports: [CartContainerModule],
      declarations: [CartItemComponent],
    });

    const component = fixture.componentInstance;
    expect(component.cart$).toBeDefined();
  });
});
