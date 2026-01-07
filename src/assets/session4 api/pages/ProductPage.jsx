import axios from 'axios';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function ProductPage() {
  const params = useParams();
  const [product, setProduct] = useState({});
  useEffect(() => {
    let id = params.productId;
    let url = `https://fakestoreapi.com/products/${id}`;
    axios
      .get(url)
      .then((res) => {
        let theProduct = res.data;
        setProduct(theProduct);
      })
      .catch();
  }, []);
  return (
<div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
  <div className="w-full max-w-md bg-white rounded-2xl shadow-lg overflow-hidden">
    
    {/* Product Image */}
    <div className="w-full h-64 flex items-center justify-center bg-gray-50">
      <img
        src={product.image}
        alt={product.title}
        className="h-full object-contain p-4"
      />
    </div>

    {/* Product Info */}
    <div className="p-6 text-center">
      <h1 className="text-xl font-semibold text-gray-800 mb-3">
        {product.title}
      </h1>

      <p className="text-2xl font-bold text-green-600 mb-4">
        ${product.price}
      </p>

      <button className="w-full bg-black text-white py-2 rounded-xl hover:bg-gray-800 transition">
        Add to Cart
      </button>
    </div>

  </div>
</div>

  );
}