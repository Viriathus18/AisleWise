export interface Product {
  id: number;
  name: string;
  price: number;
  emoji: string;
  cat: string;
  aisle: string;
  shelf: string;
  slot: string;
  expiry: string;
  discount: number | null;
  desc: string;
}

export interface Category {
  id: string;
  label: string;
  emoji: string;
}

export interface CartItemView {
  cartItemId?: number;
  cartId: number;
  productId: string;
  quantity: number;
  quantity_requested: number;
  price: number;
  name: string;
  emoji: string;
  aisle: string;
  shelf: string;
}
