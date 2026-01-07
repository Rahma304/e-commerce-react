import { Link } from "react-router-dom";

const Main = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white px-4">
      <h1 className="text-5xl font-extrabold mb-4 drop-shadow-lg">
        Welcome to Our Store
      </h1>

      <p className="text-lg mb-8 text-center max-w-xl drop-shadow-md">
        Discover amazing products and deals! Click the button below to explore our Shop.
      </p>

      <Link to="/shop">
        <button className="btn btn-primary btn-lg shadow-lg transform transition hover:scale-105">
          Go to Shop
        </button>
      </Link>
    </div>
  );
};

export default Main;

