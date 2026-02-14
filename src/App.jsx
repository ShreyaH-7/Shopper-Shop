import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import Cart from "./Pages/Cart";
import Login from "./Pages/Login";
import ThankYou from "./Pages/ThankYou";
import Register from "./Pages/Register";
import "./App.css";
function App(){
  return(
     <BrowserRouter>
        <Header />
   <Routes>
          <Route path="/" element={< Home />} />
           <Route path="/cart" element={< Cart />} />
             <Route path="/login" element={< Login />} />
       <Route path="/register" element={< Register />} />
           <Route path="/thank-you" element={< ThankYou />} />
       </Routes>
        <Footer />
     </BrowserRouter>
  );
}
export default App;