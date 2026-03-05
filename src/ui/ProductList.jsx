import React from 'react';
import { useSelector } from 'react-redux';
import ProductCard from './ProductCard';
import './ProductList.css';

const ProductList = ({ search }) => {
  const products = useSelector((state) => state.products.items);
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="product-list">
      {filtered.map((prod) => (
        <ProductCard key={prod.id} product={prod} />
      ))}
    </div>
  );
};

export default ProductList;
