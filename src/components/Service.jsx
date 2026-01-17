import React from "react";
import { services } from "../assets/assets";
import { IoCheckmarkCircle } from "react-icons/io5";

const Service = () => {
  return (
    <section id="services" className="py-20">
      {/* Header Div */}
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2
            data-aos="fade-up"
            className="text-4xl md:text-5xl font-playfair font-bold mb-6"
          >
            Our <span className="text-gradient-rose">Services</span>
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-xl text-charcoal/80 max-w-3xl mx-auto"
          >
            Comprehensive wedding photography services tailored to your needs
          </p>
        </div>

        {/* Card Div */}
        <div
          data-aos="fade-up"
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
        >
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:transition-all hover:duration-300 cursor-pointer"
            >
              <div
                className={`bg-gradient-${service.color} w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl`}
              >
                <service.icon />
              </div>
              <h3 className="text-2xl font-playfair font-bold mb-4">
                {service.title}
              </h3>
              <p className="text-charcoal/70 mb-6">{service.description}</p>

              <ul className="space-y-4 mb-4">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <IoCheckmarkCircle
                      className={`text-${service.color} mr-3 text-xl`}
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Service;
