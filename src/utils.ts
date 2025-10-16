interface Priceable {
  price: number;
}

export function applyDiscount(item: Priceable, discount: number) {
  return item.price * (1 - discount);
}
