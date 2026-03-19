"use client";

import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

export default function PrivacyPolicy() {
  return (
    <div>
  
      <section className="relative w-full min-h-[600px] sm:min-h-[500px] flex items-center justify-center bg-[url('/images/gallery/gallery-bg.webp')] bg-cover bg-center">
        <div className="relative z-10 flex flex-col justify-center items-center text-center h-full px-4 md:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-white font-grotesk uppercase font-bold text-4xl sm:text-[70px] leading-tight pt-12"
          >
            Privacy Policy
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-white font-Inter text-lg sm:text-2xl mt-4"
          >
            Effective Date: 1st November 2025
          </motion.p>
        </div>
      </section>

     
      <div className="px-4 sm:px-0 2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full sm:py-20 space-y-12">
       
        {[
          {
            title: "1. Introduction",
            content:
              "Sea Star Films (“we”, “us”, “our”) is committed to protecting your personal information. This Privacy Policy describes how we collect, use, disclose, and safeguard your information when you visit our website (https://seastarfilm.com/) or otherwise interact with us via email, telephone or other means. By accessing our website or providing your information, you agree to the terms of this policy."
          },
          {
            title: "2. Information We Collect",
            content:
              "We may collect and process the following categories of information: Information you provide directly (name, email, telephone, company name, job title, correspondence) and automatically collected information (IP address, browser type, operating system, referring website, pages visited, cookies, and usage data)."
          },
          {
            title: "3. How We Use Your Information",
            content:
              "We use your personal information to respond to enquiries, maintain and improve our website and services, send updates and promotions (if opted-in), comply with legal obligations, and perform analytics to enhance user experience."
          },
          {
            title: "4. Disclosure of Your Information",
            content:
              "We may disclose your personal information to third-party service providers performing functions on our behalf, if required by law, or in connection with a sale, merger or change of control of our business."
          },
          {
            title: "5. Cookies and Tracking Technologies",
            content:
              "We use cookies and similar tracking technologies to collect usage data, remember your preferences, and improve site performance. You may disable cookies via your browser settings; however, some features may not function correctly."
          },
          {
            title: "6. Third-Party Links",
            content:
              "Our website may include links to other websites not operated by us. We are not responsible for their privacy practices. Please review their policies before providing personal information."
          },
          {
            title: "7. Data Security",
            content:
              "We implement reasonable measures to protect your personal information. However, no method of transmission over the Internet or electronic storage is completely secure."
          },
          {
            title: "8. Your Rights",
            content:
              "Depending on your location, you may have rights to access, rectify, erase, restrict, object to processing, or port your personal information. Contact us to exercise these rights."
          },
          {
            title: "9. Children",
            content:
              "Our website is not directed to children under [insert age]. We do not knowingly collect personal information from children without parental consent."
          },
          {
            title: "10. International Data Transfers",
            content:
              "Your information may be transferred to countries outside your residence. By submitting your information, you consent to such transfers."
          },
          {
            title: "11. Changes to This Privacy Policy",
            content:
              "We may update this Privacy Policy from time to time. Changes will be posted on our website with the updated effective date. Continued use signifies acceptance."
          },
          {
            title: "12. Contact Us",
            content:
              "Email: info@seastarfilm.com\nTelephone: +44 20 3918 1235\nAddress: Unit 10, Roslin Square, Roslin Rd, London W3 8DH"
          }
        ].map((section, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="space-y-4"
          >
            <h2 className="text-3xl font-bold font-Inter text-black">{section.title}</h2>
            <p className="text-lg font-Inter text-gray-800 whitespace-pre-line">{section.content}</p>
          </motion.div>
        ))}
      </div>

     
      <div className="px-4 sm:px-0 max-w-[1340px] mx-auto w-full py-20">
        <div className="flex flex-col md:flex-row gap-12">
          <div className="w-full md:w-[35%]">
            <div
              className="relative rounded-3xl overflow-hidden p-8 text-white backdrop-blur-sm bg-cover bg-center pb-24 pt-12"
              style={{ backgroundImage: "url('/images/contact/get-in-touch.webp')" }}
            >
              <div className="relative z-10">
                <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
                <p className="text-grey-400 text-lg font-Inter mb-8 leading-relaxed">
                  Explore our services today and see how we can help you succeed.
                </p>

                <div className="space-y-6">
                  <h6 className="font-semibold text-xl mb-4">Email</h6>
                  <div className="flex items-center gap-3">
                    <FiMail className="text-[#F05A28] text-2xl" />
                    <a
                      href="mailto:info@seastarfilm.com"
                      className="text-gray-200 font-Inter hover:underline"
                    >
                      info@seastarfilm.com
                    </a>
                  </div>

                  <h6 className="font-semibold text-xl mb-4">Contact</h6>
                  <div className="flex items-center gap-3">
                    <FiPhone className="text-[#F05A28] text-2xl" />
                    <a
                      href="tel:+442039181235"
                      className="text-gray-200 font-Inter hover:underline"
                    >
                      020 3918 1235
                    </a>
                  </div>

                  <h6 className="font-semibold text-xl mb-4">Address</h6>
                  <div className="flex items-start gap-3">
                    <FiMapPin className="text-[#F05A28] text-2xl mt-1" />
                    <a
                      href="https://maps.app.goo.gl/AtjkhA2nWt987B7t8"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-200 leading-relaxed hover:underline"
                    >
                      Unit 10, Roslin Square, Roslin Rd, <br />
                      London W3 8DH
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
              <form className="w-full md:w-[65%] space-y-6">
            <div>
              <label className="block text-2xl font-medium font-Inter text-[#252525] mb-2">Your Name</label>
              <input
                type="text"
                className="w-full bg-[#F5F8F7] px-5 py-4 rounded-xl outline-none text-gray-700"
                placeholder="Full Name"
                required
              />
            </div>

            <div>
             <label className="block text-2xl font-medium font-Inter text-[#252525] mb-2">Email</label>
              <input
                type="email"
                className="w-full bg-[#F5F8F7] px-5 py-4 rounded-xl outline-none text-gray-700"
                placeholder="contact@test.com"
                required
              />
            </div>

            <div>
              <label className="block text-2xl font-medium font-Inter text-[#252525] mb-2">Subject</label>
              <input
                type="text"
                className="w-full bg-[#F5F8F7] px-5 py-4 rounded-xl outline-none text-gray-700"
                placeholder="Phone Number"
                required
              />
            </div>

            <div>
             <label className="block text-2xl font-medium font-Inter text-[#252525] mb-2">Your Message</label>
              <textarea
                className="w-full bg-[#F5F8F7] px-5 py-4 rounded-xl outline-none text-gray-700 h-40 resize-none"
                placeholder="Describe here"
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-[#F05A28] text-white px-10 py-4 rounded-full font-semibold hover:bg-[#d54d22] transition"
            >
              Submit Now
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
