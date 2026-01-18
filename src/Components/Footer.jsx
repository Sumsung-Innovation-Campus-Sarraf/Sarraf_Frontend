const Footer = () => {
  return (
    <footer  id="footer" className="bg-[#0B5D1E] text-white mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* About / Description */}
          <div>
            <h4 className="text-[#D4AF37] font-semibold mb-4">Sarraf</h4>
            <p className="text-white text-sm leading-relaxed">
              Sarraf provides real-time estimates for USD & EUR exchange rates in Algeria. Simple, transparent, and reliable.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-[#D4AF37] font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-[#D4AF37] cursor-pointer transition">Home</li>
              <li className="hover:text-[#D4AF37] cursor-pointer transition">Estimate</li>
              <li className="hover:text-[#D4AF37] cursor-pointer transition">Contact</li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="text-[#D4AF37] font-semibold mb-4">Info</h4>
            <ul className="space-y-2 text-sm text-white">
              <li>USD ⇄ DZD</li>
              <li>EUR ⇄ DZD</li>
              <li>Unofficial market estimates</li>
              <li>Updated regularly</li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white my-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between text-sm text-white gap-4">
          <p>© {new Date().getFullYear()} Sarraf. All rights reserved.</p>
          <p className="text-center md:text-right">
            For currency exchange estimation in Algeria
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
