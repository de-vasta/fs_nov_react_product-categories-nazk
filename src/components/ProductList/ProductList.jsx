import { Product } from '../Product/Product';

export function ProductList({ products }) {
  return products.map(product => (
    <Product key={product.id} product={product} />
  ));
}
