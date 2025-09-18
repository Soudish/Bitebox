import { Route, Routes } from "react-router-dom";
import Navbar from "./components/navbar/navbar";
import Home from "./pages/home/home";
import Cart from "./pages/cart/cart";
import PlaceOrder from "./pages/PlaceOrder/placeOrder";
import "./App.css";

function App() {
  return (
    <div className="App">
      {/* Navbar stays at the top */}
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/order" element={<PlaceOrder />} />
      </Routes>
      
      
    </div>
  );
}

export default App;
