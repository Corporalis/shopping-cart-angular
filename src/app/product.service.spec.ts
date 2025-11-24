import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ProductService } from './services/product.service';

describe('ProductService', () => {
  let service: ProductService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductService],
    });
    service = TestBed.inject(ProductService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return an array of products', (done) => {
    service.getAll().subscribe((products) => {
      expect(products).toBeDefined();
      expect(Array.isArray(products)).toBe(true);
      expect(products.length).toBeGreaterThan(0);
      done();
    });
  });

  it('should return products with correct structure', (done) => {
    service.getAll().subscribe((products) => {
      const product = products[0];
      expect(product).toHaveProperty('id');
      expect(product).toHaveProperty('name');
      expect(product).toHaveProperty('price');
      expect(typeof product.id).toBe('number');
      expect(typeof product.name).toBe('string');
      expect(typeof product.price).toBe('number');
      done();
    });
  });

  it('should return 6 products', (done) => {
    service.getAll().subscribe((products) => {
      expect(products.length).toBe(6);
      done();
    });
  });

  it('should return products with increasing prices', (done) => {
    service.getAll().subscribe((products) => {
      expect(products[0].price).toBe(100);
      expect(products[1].price).toBe(200);
      expect(products[2].price).toBe(300);
      expect(products[3].price).toBe(400);
      expect(products[4].price).toBe(500);
      expect(products[5].price).toBe(600);
      done();
    });
  });
});
