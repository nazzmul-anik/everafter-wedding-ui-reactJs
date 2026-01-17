import React, { useEffect } from "react";
import Aos from "aos";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Portfolio from "./components/Portfolio";
import About from "./components/About";
import Service from "./components/Service";
import Pricing from "./components/Pricing";
import Testimonial from "./components/Testimonial";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => {
  // init aos

  useEffect(() => {
    Aos.init({
      duration: 1000,
      once: false,
      offset: 100,
    });

    // Parallax effect
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const heroBg = document.querySelector(".hero-bg");
      if (heroBg) {
        heroBg.computedStyleMap.transform = `translateY(${scrolled * 0.5}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <>
      <div className="bg-cream text-charcoal font-inter">
        <Navbar />
        <Hero />
        <Stats />
        <Portfolio />
        <About />
        <Service />
        <Pricing />
        <Testimonial />
        <Contact />
        <Footer />
      </div>
    </>
  );
};

export default App;
