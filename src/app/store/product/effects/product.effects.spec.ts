import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { Observable, of, throwError } from 'rxjs';
import { ProductService } from '../../../services/product.service';
import {
  loadProducts,
  loadProductsFailure,
  loadProductsSuccess,
} from '../actions/product.actions';
import { ProductEffects } from './product.effects';

describe('ProductEffects', () => {
  let actions$: Observable<Action>;
  let effects: ProductEffects;
  let productService: jest.Mocked<ProductService>;

  const mockProducts = [
    { id: 1, name: 'Product 1', price: 100 },
    { id: 2, name: 'Product 2', price: 200 },
  ];

  beforeEach(() => {
    const productServiceMock = {
      getAll: jest.fn(),
    };

    TestBed.configureTestingModule({
      providers: [
        ProductEffects,
        provideMockActions(() => actions$),
        { provide: ProductService, useValue: productServiceMock },
      ],
    });

    effects = TestBed.inject(ProductEffects);
    productService = TestBed.inject(
      ProductService
    ) as jest.Mocked<ProductService>;
  });

  describe('loadProducts$', () => {
    it('should return loadProductsSuccess action with products on success', (done) => {
      productService.getAll.mockReturnValue(of(mockProducts));
      actions$ = of(loadProducts());

      effects.loadProducts$.subscribe((action) => {
        expect(action).toEqual(loadProductsSuccess({ products: mockProducts }));
        expect(productService.getAll).toHaveBeenCalledTimes(1);
        done();
      });
    });

    it('should return loadProductsFailure action on error', (done) => {
      const error = new Error('Failed to load products');
      productService.getAll.mockReturnValue(throwError(() => error));
      actions$ = of(loadProducts());

      effects.loadProducts$.subscribe((action) => {
        expect(action).toEqual(loadProductsFailure({ error }));
        expect(productService.getAll).toHaveBeenCalledTimes(1);
        done();
      });
    });

    it('should handle empty product list', (done) => {
      productService.getAll.mockReturnValue(of([]));
      actions$ = of(loadProducts());

      effects.loadProducts$.subscribe((action) => {
        expect(action).toEqual(loadProductsSuccess({ products: [] }));
        done();
      });
    });

    it('should call productService.getAll when loadProducts action is dispatched', (done) => {
      productService.getAll.mockReturnValue(of(mockProducts));
      actions$ = of(loadProducts());

      effects.loadProducts$.subscribe(() => {
        expect(productService.getAll).toHaveBeenCalled();
        done();
      });
    });
  });
});
