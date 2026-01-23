import React from "react";
import Navbar from "../Components/Navbar.jsx";
import Hero from "../Components/Hero.jsx";
import CallToAction from "../Components/Call.jsx";
import DailyPrices from "../Components/DailyPrices.jsx";
import Footer from "../Components/Footer.jsx";
import StarrySky from "../Components/sky.jsx";

function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen relative">
      {/* Starry sky behind everything */}
      <StarrySky />
      <Navbar />
      <Hero />
      <CallToAction />  
      <section id="daily-prices">
        <DailyPrices />
      </section>
      <Footer />
    </div>
  );
}

export default LandingPage;
