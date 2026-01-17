import React, { useEffect, useState } from "react";
import { navLinks } from "../assets/assets";
import { FaXmark } from "react-icons/fa6";
import { FaBars } from "react-icons/fa";
import { scrollToSection } from "../utils/scrollToSection";

const Navbar = () => {
  const [activeLink, setActiveLink] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(true);

  const handleNavClick = (link) => {
    setActiveLink(link);
    scrollToSection(link);
  };

  // useEffect(() => {
  //   if (activeLink) {
  //     scrollToSection(activeLink);
  //   }
  // }, [activeLink]);

  return (
    <div className="fixed w-full bg-white/90 backdrop-blur-md z-50 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* logo */}
          <div
            onClick={() => scrollToSection("home")}
            className="text-3xl font-playfair font-bold text-gradient-gold cursor-pointer"
          >
            Ever-After
          </div>
          {/* Desktop navigation */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link, index) => (
              <button
                className={`nav-link relative text-charcoal hover:text-gold font-medium transition duration-300 cursor-pointer ${
                  activeLink === link.id ? "active" : ""
                }`}
                onClick={() => handleNavClick(link.id)}
                key={index}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div
            onClick={() => scrollToSection("contact")}
            className="hidden md:block"
          >
            <button className="bg-gradient-gold text-white px-6 py-3 rounded-full font-medium hover:shadow-lg hover:shadow-gold/30 transition duration-300 cursor-pointer">
              Book a Session
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-xl text-charcoal cursor-pointer"
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
              scrollToSection(link.id);
            }}
          >
            {mobileMenuOpen ? <FaBars /> : <FaXmark />}
          </button>
        </div>

        <div
          className={`${
            !mobileMenuOpen ? "block" : "hidden"
          } md:hidden mt-4 pb-4`}
        >
          <div className=" flex flex-col space-y-6">
            {navLinks.map((link, index) => (
              <button
                key={index}
                onClick={() => {
                  setMobileMenuOpen(!mobileMenuOpen);
                  handleNavClick(link);
                }}
                className={`nav-link relative text-charcoal hover:text-gold font-medium transition duration-300 cursor-pointer ${
                  activeLink === link.id ? "active" : ""
                }`}
              >
                {link.label}
              </button>
            ))}

            <button
              onClick={() => {
                scrollToSection("contact");
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="bg-gradient-gold text-white px-6 py-3 rounded-full text-center mt-2 w-50 mx-auto cursor-pointer"
            >
              Book a Session
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
