import React, { useState } from "react";
import { contactInfo, faqs } from "../assets/assets";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    weddingDate: "",
    package: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your message! We will get back to you with 24hrs.");
    setFormData({
      name: "",
      email: "",
      weddingDate: "",
      package: "",
      message: "",
    });
  };

  return (
    <div id="contact" className="py-20 relative">
      <div className="absolate inset-0 bg-linear-to-r from-champagne/20 to-cream/20 -z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            {/* Heading Section */}
            <div className="text-center mb-16">
              <h2
                data-aos="fade-up"
                className="text-4xl md:text-5xl font-bold font-playfair mb-6"
              >
                Let's <span className="text-gradient-gold">Connect</span>
              </h2>
              <p
                data-aos="fade-up"
                data-aos-delay="200"
                className="text-xl text-charcoal/80 max-w-3xl mx-auto"
              >
                Ready to capture your love story? Get in touch to discuss your
                wedding photography needs.
              </p>
            </div>

            {/* For Form  */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div
                data-aos="fade-right"
                className="bg-white rounded-2xl p-8 shadow-xl"
              >
                <h3 className="text-2xl font-bold font-playfair mb-8">
                  Send us a message
                </h3>

                <form action="" onSubmit={handleSubmit} className="space-y-4">
                  {/* For name and email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block mb-2">
                        Your Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-champagne rounded focus:outline-none focus:ring-2 focus:ring-gold placeholder:text-xs"
                        placeholder="Enter your name"
                        type="text"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block mb-2">
                        Your Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-champagne rounded focus:outline-none focus:ring-2 focus:ring-gold placeholder:text-xs"
                        placeholder="Enter your email"
                        type="email"
                        required
                      />
                    </div>
                  </div>

                  {/* For Date */}
                  <div className="">
                    <label htmlFor="weddingDate" className="block mb-2">
                      Wedding Date
                    </label>
                    <input
                      id="weddingDate"
                      name="weddingDate"
                      value={formData.weddingDate}
                      onChange={handleChange}
                      type="date"
                      required
                      className="w-full px-4 py-3 border border-champagne rounded focus:outline-none focus:ring-2 focus:ring-gold"
                    />
                  </div>

                  {/* for package */}
                  <div>
                    <label htmlFor="package" className="block mb-2">
                      Package
                    </label>

                    <select
                      name="package"
                      id="package"
                      value={formData.package}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-champagne rounded focus:outline-none focus:ring-2 focus:ring-gold"
                    >
                      <option value="">Select Package</option>
                      <option value="essential">Essential $199</option>
                      <option value="premium">Premium $299</option>
                      <option value="luxury">Luxury $399</option>
                      <option value="custom">Custom Package</option>
                    </select>
                  </div>

                  {/* For Message */}
                  <div>
                    <label htmlFor="message" className="block mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-champagne rounded focus:outline-none focus:ring-2 focus:ring-gold"
                      rows={4}
                    ></textarea>
                  </div>

                  <button className="w-full bg-gradient-gold text-white py-4 rounded-full font-medium hover:shadow-xl transition duration-300 cursor-pointer">
                    Send Message
                  </button>
                </form>
              </div>

              {/* Contact Info */}
              <div data-aos="fade-left" className="">
                <h3 className="text-2xl font-playfair font-bold mb-8">
                  Get In Touch
                </h3>
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex gap-4 items-center">
                      <div className="p-4 bg-gradient-gold rounded-full text-white text-xl">
                        <info.icon />
                      </div>
                      <div className="">
                        <h4 className="text-xl font-semibold mb-2">
                          {info.title}
                        </h4>
                        <p className="text-charcoal/80">{info.details[0]}</p>
                        <p className="text-charcoal/80">{info.details[1]}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* FAQ */}
                <div className="bg-cream rounded-2xl p-8">
                  <h4 className="text-2xl font-bold pb-6">
                    Frequently Asked Question
                  </h4>
                  <div className="space-y-6">
                    {faqs.map((faq, index) => (
                      <div key={index} className="">
                        <h4 className="font-semibold text-xl mb-4">
                          {faq.question}
                        </h4>
                        <p className="text-charcoal/70 mb-4 text-sm">
                          {faq.answer}
                        </p>
                        <hr className="text-charcoal/30 mb-4" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
