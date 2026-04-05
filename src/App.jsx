import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Cart from "./pages/Cart";


import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ProductDetails from "./pages/ProductDetails";
import Users from "./pages/Users";
import Posts from "./pages/Posts";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <>
      {!isLoggedIn ? (
        <Login setIsLoggedIn={setIsLoggedIn} />
      ) : (
        <div className="container">
          
          {/* ✅ Header with login control */}
          <Header 
            isLoggedIn={isLoggedIn} 
            setIsLoggedIn={setIsLoggedIn} 
          />

          {/* ✅ ROUTES */}
          <Routes>
            <Route path="/" element={<Home />} />
            
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/users" element={<Users />} />
            <Route path="/posts" element={<Posts />} />
            <Route path="/cart" element={<Cart />} />

            {/* ✅ Dynamic Product Route */}
            <Route path="/product/:id" element={<ProductDetails />} />
          </Routes>

          {/* ✅ Footer */}
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;