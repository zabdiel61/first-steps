import { ItemCounter } from './shopping-cart/ItemCounter';

interface ItemInCart {
  productName: string;
  quantity: number;
}

const itemsInCart: ItemInCart[] = [
  { productName: 'Nintendo', quantity: 1 },
  { productName: 'Pro controller', quantity: 2 },
  { productName: 'Super Mario Kart', quantity: 5 },
];

export function FirstStepsApp() {
  return (
    <>
      <h1>Carrito de compras</h1>

      {itemsInCart.map((item) => (
        <ItemCounter
          key={item.productName}
          name={item.productName}
          quantity={item.quantity}
        />
      ))}

      {/* <ItemCounter name="Nintendo" quantity={0} />
      <ItemCounter name="Producto 2" quantity={1} />
      <ItemCounter name="Producto 3" quantity={2} /> */}
    </>
  );
}
