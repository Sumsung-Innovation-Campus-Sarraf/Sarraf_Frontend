import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logoo.png";
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const navigate = useNavigate();

  const links = ["Home", "Estimate", "Contact", "Metal"];

  const handleClick = (link) => {
    setActive(link);

    if (link === "Home") navigate("/");
    else if (link === "Estimate") navigate("/estimate");
   
    else if (link === "Contact") {
      const footer = document.getElementById("footer");
      if (footer) footer.scrollIntoView({ behavior: "smooth" });
    }
    else if (link === "Metal") navigate("/metal");

    setIsOpen(false); 
  };

  return (
    <nav className="w-full bg-transparent py-6 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Desktop Navbar - Pill Shape */}
        <div className="hidden md:flex items-center justify-between bg-white rounded-full px-8 py-4 shadow-lg">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="h-10 w-auto" />
          </div>

          {/* Menu Links */}
          <ul className="flex items-center gap-8">
            {links.map((link) => (
              <li
                key={link}
                onClick={() => handleClick(link)}
                className={`cursor-pointer font-medium transition-colors duration-300 text-sm
                  ${
                    active === link
                      ? "text-[#0B5D1E]"
                      : "text-[#0B5D1E] hover:text-white"
                  }`}
              >
                {link}
              </li>
            ))}
          </ul>

          {/* Download Button */}
          <button 
            onClick={() => {
              const estimateSection = document.getElementById("daily-prices");
              if (estimateSection)
                estimateSection.scrollIntoView({ behavior: "smooth" });
            }}
            className="bg-[#0B5D1E] text-white font-semibold px-6 py-2 rounded-full hover:bg-[#92c766] transition"
          >
            Get Estimate
          </button>
        </div>

        {/* Mobile Navbar */}
        <div className="md:hidden flex items-center justify-between bg-[#1a1a1a] rounded-full px-6 py-3 shadow-lg">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="h-10 w-auto" />
          </div>

          <button
            className="text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-2 bg-[#1a1a1a] rounded-3xl shadow-lg">
            <ul className="flex flex-col gap-2 px-6 py-4">
              {links.map((link) => (
                <li
                  key={link}
                  onClick={() => handleClick(link)}
                  className={`cursor-pointer font-medium transition-colors duration-300 py-2
                    ${
                      active === link
                        ? "text-white"
                        : "text-gray-400 hover:text-white"
                    }`}
                >
                  {link}
                </li>
              ))}
              <li className="pt-2">
                <button 
                  onClick={() => {
                    const estimateSection = document.getElementById("daily-prices");
                    if (estimateSection)
                      estimateSection.scrollIntoView({ behavior: "smooth" });
                    setIsOpen(false);
                  }}
                  className="w-full bg-white text-[#1a1a1a] font-semibold px-6 py-2 rounded-full hover:bg-[#92c766] transition"
                >
                  Get Estimate
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};
export default Navbar;