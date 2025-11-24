import { render, screen } from '@testing-library/angular';
import { ProductsComponent } from './products.component';

describe('ProductsComponent', () => {
  it('should show products', async () => {
    await render(ProductsComponent, {
      inputs: {
        products: [
          {
            id: 1,
            name: 'Test Product',
            price: 10,
          },
        ],
      },
    });

    expect(screen.getByText('Add to Cart')).toBeTruthy();
  });
});
