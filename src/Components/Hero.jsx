import React from "react";
import exchange from "../assets/exchange.png";
import ex from "../assets/exchange-rate.png";
import money from "../assets/money-transfer.png"

const Hero = () => {
  return (
    <section className="bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-12 py-28 flex flex-col-reverse lg:flex-row items-center gap-12">

        {/* Left Content */}
        <div className="lg:w-1/2 text-center lg:text-left">
          <h1 className="text-4xl text-black md:text-5xl font-bold mb-6">
            Real-time Currency & Metals Rates
          </h1>
          <p className="text-black text-lg md:text-xl mb-8">
            Get accurate estimates for USD, EUR, Gold, and Silver in Algeria. 
            Simple, transparent, and updated daily.
          </p>
          <button
            onClick={() => {
              const estimateSection = document.getElementById("daily-prices");
              if (estimateSection)
                estimateSection.scrollIntoView({ behavior: "smooth" });
            }}
            className="bg-yellow-400 text-black font-bold px-6 py-3 rounded-lg hover:bg-yellow-300 transition"
          >
            Estimate Now
          </button>
        </div>

        {/* Right Illustration */}
        <div className="lg:w-1/2 flex justify-center px-12 lg:justify-end">
          <img
            src={money}
            alt="Currency illustration"
            className="w-1/2 max-w-sm"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
