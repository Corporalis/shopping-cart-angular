import { TestBed } from '@angular/core/testing';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { render, screen } from '@testing-library/angular';
import {
  addToCart,
  loadProducts,
} from '../../store/product/actions/product.actions';
import { selectAllProducts } from '../../store/product/selectors/product.selectors';
import { ProductsComponent } from '../products/products.component';
import { ProductsContainerComponent } from './products-container.component';

describe('ProductsContainerComponent', () => {
  it('should render no items', async () => {
    await render(ProductsContainerComponent, {
      providers: [
        provideMockStore({
          selectors: [
            {
              selector: selectAllProducts,
              value: [],
            },
          ],
        }),
      ],
    });
  });

  it('should dispatch loadProducts action on init', async () => {
    const { fixture } = await render(ProductsContainerComponent, {
      providers: [
        provideMockStore({
          selectors: [
            {
              selector: selectAllProducts,
              value: [],
            },
          ],
        }),
      ],
    });

    const store = TestBed.inject(MockStore);
    const dispatchSpy = jest.spyOn(store, 'dispatch');

    const component = fixture.componentInstance;
    component.ngOnInit();

    expect(dispatchSpy).toHaveBeenCalledWith(loadProducts());
  });

  it('should render products when available', async () => {
    const mockProducts = [
      { id: 1, name: 'Product 1', price: 100 },
      { id: 2, name: 'Product 2', price: 200 },
    ];

    await render(ProductsContainerComponent, {
      providers: [
        provideMockStore({
          selectors: [
            {
              selector: selectAllProducts,
              value: mockProducts,
            },
          ],
        }),
      ],
      declarations: [ProductsComponent],
    });

    expect(screen.getByText('Product 1')).toBeTruthy();
    expect(screen.getByText('Product 2')).toBeTruthy();
  });

  it('should dispatch addToCart action when product is added', async () => {
    const mockProducts = [{ id: 1, name: 'Product 1', price: 100 }];

    const { fixture } = await render(ProductsContainerComponent, {
      providers: [
        provideMockStore({
          selectors: [
            {
              selector: selectAllProducts,
              value: mockProducts,
            },
          ],
        }),
      ],
    });

    const store = TestBed.inject(MockStore);
    const dispatchSpy = jest.spyOn(store, 'dispatch');

    const component = fixture.componentInstance;
    component.addProductToCart(mockProducts[0]);

    expect(dispatchSpy).toHaveBeenCalledWith(
      addToCart({ product: mockProducts[0] })
    );
  });

  it('should select all products from store', async () => {
    const { fixture } = await render(ProductsContainerComponent, {
      providers: [
        provideMockStore({
          selectors: [
            {
              selector: selectAllProducts,
              value: [],
            },
          ],
        }),
      ],
    });

    const component = fixture.componentInstance;
    expect(component.products$).toBeDefined();
  });
});
