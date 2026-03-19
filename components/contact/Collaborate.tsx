"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";

export default function Collaborate() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [subject, setSubject] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  // status now has a proper union type (fixes the TS error you saw)
  const [status, setStatus] = useState<"success" | "error" | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (res.ok) {
        setStatus("success");
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        // you can inspect server error message if needed
        try {
          const data = await res.json();
          console.error("Server error:", data);
        } catch {
          console.error("Server returned non-JSON error");
        }
        setStatus("error");
      }
    } catch (err) {
      console.error("Fetch error:", err);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="px-4 sm:px-0 2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full py-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-black font-Inter font-bold text-3xl sm:text-[55px] leading-tight mb-12"
        >
          Have a Cool Idea? Lets <br />Collaborate
          <span className="text-[#F05A28]">.</span>
        </motion.p>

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
                    <a href="mailto:info@seastarfilm.com" className="text-gray-200 font-Inter hover:underline">
                     info@seastarfilm.com
                    </a>
                  </div>

                  <h6 className="font-semibold text-xl mb-4">Contact</h6>
                  <div className="flex items-center gap-3">
                    <FiPhone className="text-[#F05A28] text-2xl" />
                    <a href="tel:+442039181235" className="text-gray-200 font-Inter hover:underline">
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

          <form onSubmit={handleSubmit} className="w-full md:w-[65%] space-y-6" noValidate>
            <div>
              <label className="block text-2xl font-medium font-Inter text-[#252525] mb-2">Your Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                className="w-full bg-[#F5F8F7] px-5 py-4 rounded-xl outline-none text-gray-700"
                placeholder="Full Name"
                required
              />
            </div>

            <div>
              <label className="block text-2xl font-medium font-Inter text-[#252525] mb-2">Email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                className="w-full bg-[#F5F8F7] px-5 py-4 rounded-xl outline-none text-gray-700"
                placeholder="contact@test.com"
                required
              />
            </div>

            <div>
              <label className="block text-2xl font-medium font-Inter text-[#252525] mb-2">Subject</label>
              <input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                type="text"
                className="w-full bg-[#F5F8F7] px-5 py-4 rounded-xl outline-none text-gray-700"
                placeholder="Subject"
                required
              />
            </div>

            <div>
              <label className="block text-2xl font-medium font-Inter text-[#252525] mb-2">Your Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-[#F5F8F7] px-5 py-4 rounded-xl outline-none text-gray-700 h-40 resize-none"
                placeholder="Describe here"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-[#F05A28] text-white px-10 py-4 rounded-full font-semibold hover:bg-[#d54d22] transition disabled:opacity-60"
            >
              {loading ? "Sending..." : "Submit Now"}
            </button>

            {status === "success" && <p className="text-green-600">Message sent successfully!</p>}
            {status === "error" && <p className="text-red-600">Something went wrong. Try again later.</p>}
          </form>
        </div>
      </div>

      <div className="px-4 sm:px-0 2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full pt-10 h-[600px]">
        <div className="relative w-full h-full rounded-3xl overflow-hidden">
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19830.42985457975!2d-0.2461!3d51.5165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761b32e3c056f9%3A0x324b92c4b9e0dbf9!2sRoslin%20Square%2C%20London%2C%20UK!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
      className="w-full h-full border-0 pointer-events-none"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  </div>
      </div>
    </>
  );
}
