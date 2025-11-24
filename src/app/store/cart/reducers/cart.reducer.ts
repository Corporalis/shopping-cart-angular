import { createReducer, on } from '@ngrx/store';
import { CartState } from '../../../models/cartState';
import {
  addToCart,
  removeFromCart,
} from '../../product/actions/product.actions';

export const initialState: CartState = {
  cart: [],
};

export const cartReducer = createReducer(
  initialState,
  on(addToCart, (state, { product }) => {
    const cart = [...state.cart].map((cartProduct) =>
      cartProduct.id === product.id
        ? { ...cartProduct, quantity: cartProduct.quantity + 1 }
        : cartProduct
    );

    const index = cart.findIndex((p) => p.id === product.id);

    if (index === -1) {
      const newCartProduct = { ...product, quantity: 1 };
      cart.push(newCartProduct);
    }

    return {
      ...state,
      cart: cart,
    };
  }),
  on(removeFromCart, (state, { productId }) => {
    const cart = [...state.cart].map((cartProduct) =>
      cartProduct.id === productId
        ? { ...cartProduct, quantity: cartProduct.quantity - 1 }
        : cartProduct
    );

    const cartProduct = cart.find((product) => product.id === productId);

    return {
      ...state,
      cart:
        cartProduct?.quantity === 0
          ? state.cart.filter((product) => product.id !== productId)
          : cart,
    };
  })
);
