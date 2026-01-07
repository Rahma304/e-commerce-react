import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function ShopPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const url = "https://fakestoreapi.com/products";
    axios
      .get(url)
      .then((res) => {
        setProducts(res.data);
        console.log("Request success");
      })
      .catch(() => {
        alert("Request failed");
      });
  }, []);

  return (
    <div className="min-h-screen bg-base-200 py-10 px-4">
      <h1 className="text-4xl font-bold text-center mb-10">All Products</h1>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((el) => (
          <div
            key={el.id}
            className="card bg-base-100 shadow-xl hover:scale-105 transition-transform"
          >

            <figure className="px-4 pt-4">
              <img
                src={el.image}
                alt={el.title}
                className="h-48 object-contain"
              />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title line-clamp-2">{el.title}</h2>
              <p className="font-semibold text-lg">Price: ${el.price}</p>
              <div className="card-actions mt-4 w-full justify-center">
                                  <Link to={'/shop/product/' + el.id} className="btn btn-active">
                    Show More Details
                  </Link>
                <button className="btn btn-primary btn-block">
                  Add to Cart
                </button>

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
