import { Facebook, Instagram } from "lucide-react";
import React from "react";

const Footer = () => {
  return (
    <>
      <div className="Footer bg-slate-900 text-white px-6 py-10 flex flex-col md:flex-row justify-around items-center md:items-start gap-8">
        
        {/* About Us */}
        <div className="about-us max-w-xs text-center md:text-left">
          <p className="text-lg font-bold mb-2">About Us</p>
          <p className="text-sm">
            Stylophy brings trendy fashion with quality, comfort, and modern elegance.
          </p>
        </div>

        {/* Quick Links */}
        <div className="quick-link flex flex-col text-center md:text-left">
          <p className="text-lg font-bold mb-2">Quick Links</p>
          <ul className="space-y-1 text-sm">
            <li>All Products</li>
            <li>Contact Us</li>
            <li>FAQ</li>
          </ul>
        </div>

        {/* Follow Us */}
        <div className="follow-us flex flex-col text-center md:text-left">
          <p className="text-lg font-bold mb-2">Follow Us</p>
          <div className="icons flex justify-center md:justify-start gap-4 text-2xl">
            <Facebook className="cursor-pointer hover:text-gray-400" />
            <Instagram className="cursor-pointer hover:text-gray-400" />
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="copyright bg-white text-black p-2 text-center text-sm">
        <p>© 2025, Stylophy Powered by Ahsan</p>
      </div>
    </>
  );
};

export default Footer;
