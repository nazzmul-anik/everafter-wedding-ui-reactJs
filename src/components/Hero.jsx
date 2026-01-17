import React from "react";
import { assets } from "../assets/assets";
import { scrollToSection } from "../utils/scrollToSection";

const Hero = () => {
  return (
    <section id="home" className="pt-20 md:pt-24 relative clip-path-hero">
      <div className="relative h-screen flex items-center">
        {/* background image */}
        <div className="absolute inset-0 z-0 hero-bg">
          <img
            className="h-full w-full object-cover"
            src={assets.bgImg}
            alt="Background Cover"
          />
          <div className="absolute inset-0 bg-linear-to-r from-charcoal/70 to-charcoal/50"></div>
        </div>

        {/* Hero Contain */}
        <div className="container mx-auto px-4 z-10 relative">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-playfair text-white mb-6 font-bold">
              Capturing Your{" "}
              <span className="text-gradient-gold">Love Story</span>
            </h1>
            <p className="text-xl md:text-2xl text-white">
              We specialize in creating timeless wedding photographs that tell
              the unique story of your special day.
            </p>
            <div className="flex flex-col md:flex-row gap-4 mt-4">
              <button
                onClick={() => scrollToSection("portfolio")}
                className="bg-gradient-gold text-white px-8 py-4 rounded-full text-lg font-medium hover:shadow-xl hover:shadow-gold/30 transition duration-300 cursor-pointer"
              >
                View Our Work
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-medium hover:bg-white/10 transition duration-300 cursor-pointer"
              >
                Get in Touch
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
