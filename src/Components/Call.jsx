import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";

const CallToAction = () => {
    const navigate = useNavigate();

  const Estimate = () => {
    navigate("/estimate");
  };
 const handleSubmit = () => {
    if (email) {
      console.log('Email submitted:', email);
      setEmail('');
    }
  };
  const [email, setEmail] = useState('');

  return (
    <section className="py-2">
         <div className="bg-[#094a18] max-w-4xl  mx-auto px-16 py-16 rounded-2xl">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-block bg-[#a3d977] text-[#0B5D1E] text-xs font-bold px-4 py-1 rounded-full mb-4">
            SUBSCRIBE
          </div>
          <h2 className="text-3xl text-white md:text-4xl font-bold mb-4">
            Everything you need<br />
            <span className="relative">
              in one place
              <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 200 8" fill="none">
                <path d="M1 6C50 2 150 2 199 6" stroke="#a3d977" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </span>
          </h2>
          <p className="text-gray-300 mb-8">Stay updated with the latest exchange rates</p>
          
          {/* Email Input */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email address"
              className="w-full sm:flex-1 px-6 py-3 rounded-full text-gray-800 outline-none focus:ring-2 focus:ring-[#a3d977]"
            />
            <button
              onClick={handleSubmit}
              className="w-full sm:w-auto bg-[#a3d977] text-[#0B5D1E] font-semibold px-8 py-3 rounded-full hover:bg-[#92c766] transition"
            >
              Get started
            </button>
          </div>
        </div>
      </div>

    </section>
  );
};

export default CallToAction;
