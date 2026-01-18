import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logoo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const navigate = useNavigate();

  const links = ["Home", "Estimate", "Contact"];

  const handleClick = (link) => {
    setActive(link);

    if (link === "Home") navigate("/");
    else if (link === "Estimate") navigate("/estimate");
    else if (link === "Contact") {
      const footer = document.getElementById("footer");
      if (footer) footer.scrollIntoView({ behavior: "smooth" });
    }

    setIsOpen(false); 
  };

  return (
    <nav className="w-full bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img src={logo} className="h-12 w-auto" />
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <li
              key={link}
              onClick={() => handleClick(link)}
              className={`cursor-pointer font-medium transition-colors duration-300
                ${
                  active === link
                    ? "text-[#0B5D1E] border-b-2 border-[#D4AF37]"
                    : "text-gray-600 hover:text-[#1E8F4A]"
                }`}
            >
              {link}
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#0B5D1E]"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <ul className="flex flex-col gap-4 px-6 py-4">
            {links.map((link) => (
              <li
                key={link}
                onClick={() => handleClick(link)}
                className={`cursor-pointer font-medium transition-colors duration-300
                  ${
                    active === link
                      ? "text-[#0B5D1E]"
                      : "text-gray-600 hover:text-[#1E8F4A]"
                  }`}
              >
                {link}
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
