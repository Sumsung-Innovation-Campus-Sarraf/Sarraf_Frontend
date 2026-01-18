import React from "react";
import { useNavigate } from "react-router-dom";

const CallToAction = () => {
    const navigate = useNavigate();

  const Estimate = () => {
    navigate("/estimate");
  };


  return (
    <section className="bg-gray-50 py-24">
      <div className="max-w-4xl mx-auto text-center px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
          Estimate Euro, Dollar, Silver & Gold Anytime
        </h2>
        <p className="text-gray-700 text-lg mb-8">
          Know the real-time rates and always stay ahead. With Sarraf you are always a winner!
        </p>
        <button
          onClick={Estimate}
          className="bg-yellow-400 text-[#0B5D1E] font-semibold px-8 py-4 rounded-lg hover:bg-yellow-300 transition text-lg"
        >
          Go to Estimates
        </button>
      </div>
    </section>
  );
};

export default CallToAction;
