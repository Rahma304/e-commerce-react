import { BrowserRouter, Routes, Route } from "react-router-dom";
import ShopPage from "./assets/session4 api/pages/ShopPage";
import ProductPage from "./assets/session4 api/pages/ProductPage"
import Mainpage from "./assets/session4 api/pages/Mainpage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
          <Route path="/" element={<Mainpage />} />  
        <Route path="/shop" element={<ShopPage />} />
                 {/* Dynamic Route */}
          <Route path="/shop/product/:productId" element={<ProductPage />} />
      </Routes>
    </BrowserRouter>
  );
}
