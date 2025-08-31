import { useState } from "react";
import { Menu, X, Search, User, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const texts = [
    "Welcome To Stylophy",
    "Free Shipping On Orders Above Rs. 3000",
    "Summer Sale Is Live Now!"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? texts.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === texts.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div className="navbar-container shadow-md">
      {/* ===== HEADER ===== */}
      <div className="header bg-slate-900 text-white p-2 text-sm flex justify-center items-center gap-15">
        <button onClick={handlePrev}>
          <ChevronLeft />
        </button>
        <div className="w-64 text-center overflow-hidden">
          <p className="transition-all duration-500 ease-in-out">
            {texts[currentIndex]}
          </p>
        </div>
        <button onClick={handleNext}>
          <ChevronRight />
        </button>
      </div>

      {/* ===== DESKTOP NAVBAR ===== */}
      <div className="hidden md:flex bg-white p-4 flex justify-center items-center gap-100">
        {/* LEFT: Search */}
        <div className="navbar-left">
          <Search className="text-black" />
        </div>

        {/* CENTER: Logo */}
        <div className="navbar-center">
          <img
            src="https://stylophy.com/cdn/shop/files/RED_2.png?v=1726754231&width=240"
            className="h-20"
          />
        </div>

        {/* RIGHT: User */}
        <div className="navbar-right">
          <User className="text-black" />
        </div>
      </div>

      {/* ===== MOBILE NAVBAR ===== */}
      <div className="flex md:hidden bg-white p-4 items-center justify-between relative">
        {/* LEFT: Menu toggle */}
        <div className="navbar-left">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* CENTER: Logo */}
        <div className="navbar-center">
          <img
            src="https://stylophy.com/cdn/shop/files/RED_2.png?v=1726754231&width=240"
            className="h-12 sm:h-16"
          />
        </div>

        {/* RIGHT: Search + User */}
        <div className="navbar-right flex items-center gap-4">
          <Search className="text-black" />
          <User className="text-black" />
        </div>
      </div>

      {/* ===== NAVBAR MENU ===== */}
      <div
        className={`menu-list md:block ${
          isOpen ? "block" : "hidden"
        } bg-white md:bg-transparent`}
      >
        <ul className="p-4 text-center flex flex-col md:flex-row md:justify-center md:items-center gap-4 md:gap-10 text-sm font-semibold">
          <div className="flex items-center gap-1 justify-center">
            <li>Men</li>
            <ChevronDown size={16} />
          </div>
          <div className="flex items-center gap-1 justify-center">
            <li>Women</li>
            <ChevronDown size={16} />
          </div>
          <div className="flex items-center gap-1 justify-center">
            <li>Kids</li>
            <ChevronDown size={16} />
          </div>
          <li>Summer Sale</li>
          <li>Clearance Sale</li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;