import { useState } from "react";
import { Menu, X, Search, User, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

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

    const [openDropdown, setOpenDropdown] = useState(null);

    const toggleDropdown = (menu) => {
        setOpenDropdown(openDropdown === menu ? null : menu);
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
            <div className="hidden md:flex bg-white p-4  justify-center items-center gap-100">
                {/* LEFT: Search */}
                <div className="navbar-left">
                    <Search className="text-black" />
                </div>

                {/* CENTER: Logo */}
                <div className="navbar-center">
                    <Link to="/">
                        <img
                            src="/main_logo.png"
                            className="h-20"
                        />
                    </Link>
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
                    <Link to="/">
                        <img
                            src="/main_logo.png"
                            className="h-20"
                        />
                    </Link>
                </div>

                {/* RIGHT: Search + User */}
                <div className="navbar-right flex items-center gap-4">
                    <Search className="text-black" />
                    <User className="text-black" />
                </div>
            </div>

            {/* ===== NAVBAR MENU ===== */}
            <div
                className={`menu-list md:block ${isOpen ? "block" : "hidden"
                    } bg-white md:bg-transparent`}
            >
                <ul className="p-4 text-center flex flex-col md:flex-row md:justify-center md:items-center gap-4 md:gap-10 text-sm font-semibold">
                    {/* MEN */}
                    <li className="relative">
                        <div
                            className="flex items-center gap-1 justify-center cursor-pointer"
                            onClick={() => toggleDropdown("men")}
                        >
                            Men <ChevronDown size={16} />
                        </div>
                        {openDropdown === "men" && (
                            <ul className="md:absolute md:left-0 md:top-full md:mt-2 bg-white text-black shadow-md rounded-md text-left min-w-[200px] z-50 flex flex-col md:block mt-2 md:mt-0">
                                <li>
                                    <Link
                                        to="/men-basic-tee"
                                        className="block px-4 py-2 hover:bg-slate-900 hover:text-white"
                                    >
                                        Basic Tee
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/men-basic-drop-tee"
                                        className="block px-4 py-2 hover:bg-slate-900 hover:text-white"
                                    >
                                        Basic Drop Shoulder Tee
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/men-basic-full-tee"
                                        className="block px-4 py-2 hover:bg-slate-900 hover:text-white"
                                    >
                                        Basic Full Sleeves Tee
                                    </Link>
                                </li>
                            </ul>
                        )}
                    </li>

                    {/* WOMEN */}
                    <li className="relative">
                        <div
                            className="flex items-center gap-1 justify-center cursor-pointer"
                            onClick={() => toggleDropdown("women")}
                        >
                            Women <ChevronDown size={16} />
                        </div>
                        {openDropdown === "women" && (
                            <ul className="md:absolute md:left-0 md:top-full md:mt-2 bg-white text-black shadow-md rounded-md text-left min-w-[200px] z-50 flex flex-col md:block mt-2 md:mt-0">
                                <li className="px-4 py-2 hover:bg-slate-900 hover:text-white cursor-pointer">
                                    Drop Shoulder T-Shirt
                                </li>
                                <li className="px-4 py-2 hover:bg-slate-900 hover:text-white cursor-pointer">
                                    Plain T-Shirt
                                </li>
                            </ul>
                        )}
                    </li>

                    {/* KIDS */}
                    <li className="relative">
                        <div
                            className="flex items-center gap-1 justify-center cursor-pointer"
                            onClick={() => toggleDropdown("kids")}
                        >
                            Kids <ChevronDown size={16} />
                        </div>
                        {openDropdown === "kids" && (
                            <ul className="md:absolute md:left-0 md:top-full md:mt-2 bg-white text-black shadow-md rounded-md text-left 
                                min-w-[200px] z-50 flex flex-col md:block mt-2 md:mt-0">
                                <li className="px-4 py-2 hover:bg-slate-900 hover:text-white cursor-pointer">
                                    Basic Tee
                                </li>
                                <li className="px-4 py-2 hover:bg-slate-900 hover:text-white cursor-pointer">
                                    Pants
                                </li>
                            </ul>
                        )}
                    </li>

                    {/* OTHER LINKS */}
                    <li>Summer Sale</li>
                    <li>Clearance Sale</li>
                </ul>
            </div>

        </div>
    );
};

export default Navbar;