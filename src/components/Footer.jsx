import React from "react";
import { quickLinks, serviceLinks, socialLinks } from "../assets/assets";
import { scrollToSection } from "../utils/scrollToSection";

const Footer = () => {
  return (
    <div className="bg-charcoal py-12 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* logo and description */}
          <div className="md:col-span-1">
            <div className="text-3xl font-playfair font-bold text-gradient-gold mb-4">
              EverAfter
            </div>
            <p className="text-white/70 mb-6">
              Capturing timeless wedding memories with passion and artistry.
            </p>
            <div className="flex gap-3 items-center">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href="#"
                  className="bg-white/10 w-10 h-10 rounded-full flex items-center justify-center hover:bg-gold transition duration-300"
                >
                  <link.icon />
                </a>
              ))}
            </div>
          </div>

          {/* quick Links */}
          <div className="">
            <div>
              <h4 className="text-lg font-bold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => scrollToSection(link.section)}
                      className="text-white/70 hover:text-gold transition duration-300 text-left cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Service Link */}
          <div className="">
            <div>
              <h4 className="text-lg font-bold mb-6">Services</h4>
              <ul className="space-y-3">
                {serviceLinks.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => scrollToSection(link.section)}
                      className="text-white/70 hover:text-gold transition duration-300 text-left cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* news letter */}
          <div>
            <h4 className="text-lg font-bold mb-6">Stay Updated</h4>
            <p className="text-white/70 text-left mb-6">
              Subscribe for wedding tips and special offers.
            </p>
            <div className="border border-gold flex overflow-hidden rounded-xl">
              <input
                className="w-1/2 text-center"
                type="mail"
                placeholder="Your Email"
              />
              <button className="w-1/2 bg-gradient-gold p-3 text-white font-bold">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-16">
          <div className="borer border-t-1 mb-4 text-white/40"></div>
          <p className="text-center">
            © 2023 EverAfter Wedding Photography. All rights reserved Md Nazmul
            Hasan
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
