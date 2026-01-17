import React from "react";
import { testimonials } from "../assets/assets";

const Testimonial = () => {
  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}

        <div className="text-center mb-16">
          <h2
            data-aos="fade-up"
            className="text-4xl md:text-5xl font-playfair font-bold mb-6"
          >
            Happy <span className="text-gradient-rose">Couples</span>
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-xl text-charcoal/80 max-w-3xl mx-auto"
          >
            What our couples have to say about their experience
          </p>
        </div>

        <div
          data-aos="fade-up"
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
        >
          {testimonials.map((tesimonial, index) => (
            <div
              key={index}
              className="bg-cream rounded-2xl p-8 testimonial-card hover:translate-y-2 transition duration-300"
            >
              <div className="flex items-center mb-6">
                <img
                  className="w-16 h-16 rounded-full object-cover mr-4"
                  src={tesimonial.avatar}
                  alt={Testimonial.name}
                />
                <div>
                  <h4
                    className="font-bold
                  text-lg"
                  >
                    {tesimonial.name}
                  </h4>
                  <p className="text-charcoal/70 text-xs">{tesimonial.date}</p>
                </div>
              </div>
              <p className="text-charcoal/80 text-sm">{tesimonial.quote}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonial;
