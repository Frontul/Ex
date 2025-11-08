import React from "react";
import { Routes, Route } from "react-router-dom"; 
import Header from "./components/Header/Header";
import MainSection from "./components/MainSection/MainSection";
import Footer from "./components/Footer/Footer";
import SocialSidebar from "./components/SocialSidebar/SocialSidebar";
import ServicesPage from "./pages/ServicesPage";
import DeliveryBox from "./components/DeliveryBox/DeliveryBox";

import "./App.css";

function App() {
  return (
    <div className="App">
      <SocialSidebar />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<MainSection />} />
          <Route path="/services" element={<ServicesPage />} />
        </Routes>
      </main>
      <DeliveryBox /> 
      <Footer />
    </div>
  );
}

export default App;
