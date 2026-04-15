  import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Shop from "./components/Shop";
import Featured from "./components/Featured";
import About from "./components/About";
import PhoneDetails from "./components/PhoneDetails";
import Cart from "./components/Cart.jsx";

import Checkout from "./components/Checkout.jsx";






import Services from "./components/Services";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home />
              <Featured />
              <About />
              <Services />
            </>
          }
        />

        <Route path="/shop" element={<Shop />} />

         {/* Phone details page */}
        <Route path="/shop/:phoneId" element={<PhoneDetails />} />

         {/* Checkout */}
        <Route path="/checkout" element={<Checkout />} />


        <Route path="/cart" element={<Cart />} />


   


       

                

      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
