import { useNavigate } from "react-router-dom";
const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className=" flex items-center">
   <div className="max-w-5xl  mx-auto px-6 py-8 text-center bg-white text-gray-900 max-h-[78vh] rounded-2xl shadow-xl border">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 rounded-full px-4 py-2 mb-8">
          <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
          </svg>
          <span className="text-green-700 text-sm font-medium">SECURE GLOBAL FAST</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
         Your Real-Time Euro & Dollar <br />
          Rates in DZ        
          </h1>

        {/* Subtitle */}
        <p className="text-gray-600 text-lg md:text-xl mb-10 max-w-3xl mx-auto">
         Track Algeria’s unofficial exchange rates instantly and stay ahead <br />
         in the black market.        
         </p>

        {/* CTA Buttons */}
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
  <button
    onClick={() => navigate("/estimate")}
    className="bg-[#0B5D1E] text-white font-semibold px-8 py-3 rounded-full hover:bg-[#92c766] transition flex items-center gap-2 shadow-md"
  >
    Estimate
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
      <path d="M10 12l-5-5h10l-5 5z" />
    </svg>
  </button>

          
          <button className="bg-white text-gray-700 font-semibold px-8 py-3 rounded-full border-2 border-gray-300 hover:border-gray-400 transition flex items-center gap-2">
            Watch Demo
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
          </button>
        </div>

      
      </div>
    </section>
  );
};export default Hero;

