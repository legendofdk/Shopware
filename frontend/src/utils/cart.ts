import type { CartItem, OrderTotals } from "../types";

export function getCartItemCount(cart: CartItem[]) {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

export function getOrderTotals(cart: CartItem[]): OrderTotals {
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const shippingFee = subtotal > 1000000 || subtotal === 0 ? 0 : 30000;

  return {
    subtotal,
    shippingFee,
    total: subtotal + shippingFee,
  };
}
