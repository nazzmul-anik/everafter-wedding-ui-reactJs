import React from "react";
import { assets } from "../assets/assets";
import { FaAward, FaCamera } from "react-icons/fa";
import { scrollToSection } from "../utils/scrollToSection";

const About = () => {
  return (
    <div id="about" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* for image */}
          <div data-aos="fade-right" className="lg:w-1/2 relative">
            <div className="relative rounded-e-2xl overflow-hidden shadow-2xl">
              <img
                src={assets.aboutImg}
                className="w-full h-auto"
                alt="Photographer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-gradient-rose text-white px-6 py-3 rounded-full shadow-lg">
              <span className="font-bold">12+ Years Experiences</span>
            </div>
          </div>

          {/* for Content */}
          <div data-aos="fade-left" className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
              Your Story,{" "}
              <span className="text-gradient-rose">Beautifully Told</span>
            </h2>
            <p className="text-lg text-charcoal/80 mb-6">
              Hi, I'm Sarah. As a passionate wedding photographer with over 12
              years of experience, I believe that every love story deserves to
              be told in the most beautiful way.
            </p>
            <p className="text-lg text-charcoal/80 mb-8">
              My approach combines artistic vision with a documentary style,
              capturing both the grand moments and the intimate details that
              make your wedding uniquely yours.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-gold p-3 rounded-full">
                  <FaCamera className="text-white text-xl" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Candid & Natural</h4>
                  <p className="text-charcoal/70">
                    Capturing genuine emotions and moments
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-gradient-gold p-3 rounded-full">
                  <FaAward className="text-white text-xl" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Award Winning</h4>
                  <p className="text-charcoal/70">
                    Recognized excellence in wedding photography
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => scrollToSection("contact")}
              className="bg-gradient-rose text-white px-8 py-4 rounded-full font-medium hover:shadow-xl hover:shadow-rose/30 transition duration-300 cursor-pointer mt-12"
            >
              Let's Connect
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
