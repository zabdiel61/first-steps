import { ItemCounter } from './shopping-cart/ItemCounter';
export function FirstStepsApp() {
  return (
    <>
      <h1>Carrito de compras</h1>

      <ItemCounter name="Nintendo" quantity={0} />
      <ItemCounter name="Producto 2" quantity={1} />
      <ItemCounter name="Producto 3" quantity={2} />
    </>
  );
}
