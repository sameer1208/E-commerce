import React, { useContext } from "react";
import AppContext from "./context/AppContext";
import ShowProduct from "./components/product/ShowProduct";
import {} from "react-router-dom";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductDetails from "./components/product/ProductDetails";
import Navbar from "./components/Navbar";
import SearchProduct from "./components/product/SearchProduct";
import Register from "./components/user/Register";
import Login from "./components/user/Login";
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css"
import Profile from "./components/user/Profile";
import Cart from "./components/Cart"
import Address from "./components/Address"

const App = () => {
  // const {data} = useContext(AppContext);
  return (
    <Router>
      <Navbar />
      <ToastContainer/>
      <Routes>
        <Route path="/" element={<ShowProduct />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/product/search/:term" element={<SearchProduct />} />
        <Route
        path="/register"
        element={<Register/>}
        />
        <Route
        path="/login"
        element={<Login/>}
        />
        <Route path="/profile" element={<Profile/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/shipping" element={<Address/>}/>
      </Routes>
    </Router>
  );
};

export default App;

