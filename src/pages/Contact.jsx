import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import Consultation from "../components/Consultation";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { apiRequest } from "../lib/api";
import Swal from "sweetalert2";

export default function Contact() {
  const [isMobile, setIsMobile] = useState(false);
  const [isSending, setIsSending] = useState(false);

  // detect mobile
  useEffect(() => {
    setIsMobile(/iPhone|iPad|iPod|Android/i.test(navigator.userAgent));
  }, []);

  // phone click
  const handleClick = () => {
    if (isMobile) {
      window.location.href = "tel:+918667498131";
    } else {
      navigator.clipboard.writeText("+91 8667498131");

      Swal.fire({
        title: "Copied!",
        text: "Phone number copied",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
        toast: true,
        position: "top-end",
      });
    }
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    const contactForm = e.currentTarget;
    const formData = new FormData(contactForm);
    const body = Object.fromEntries(formData.entries());

    setIsSending(true);
    try {
      await apiRequest("/api/contact", {
        method: "POST",
        body,
        auth: false,
      });
      contactForm.reset();
      await Swal.fire("Success", "Message sent!", "success");
    } catch (error) {
      await Swal.fire(
        "Unable to send",
        error.message || "Please try again later.",
        "error"
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="bg-gray-50 dark:bg-gray-900">

        {/* HERO */}
        <section className="relative flex items-center justify-center h-[350px]">
          <img
            src="/images/Contact_us.jpg"
            alt="contact"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />

          <div className="relative z-10 text-center text-white">
            <h1 className="text-4xl font-bold">Contact Us</h1>

            <p className="mt-2 text-sm text-gray-200">
              <Link to="/" className="hover:text-blue-400">Home</Link>
              <span className="mx-2">➜</span>
              <span className="text-blue-600">Contact</span>
            </p>
          </div>
        </section>

        {/* CONTACT CARDS */}
        <section>
          <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto py-10 px-6 dark:text-white">

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleClick}
              className="p-10 bg-white dark:bg-gray-800 rounded-2xl shadow-lg text-center cursor-pointer"
            >
              <FaPhoneAlt className="mx-auto mb-4 text-3xl text-blue-600" />
              <h3 className="font-semibold">Phone</h3>
              <p className="text-black dark:text-gray-200">+91 8667498131</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-10 bg-white dark:bg-gray-800 rounded-2xl shadow-lg text-center"
            >
              <a href="mailto:aravinth.p@dbsoltechnologies.com">
                <FaEnvelope className="mx-auto mb-4 text-3xl text-blue-600" />
                <h3>Email</h3>
                <p className="text-black dark:text-gray-200">aravinth.p@dbsoltechnologies.com</p>
              </a>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-10 bg-white dark:bg-gray-800 rounded-2xl shadow-lg text-center"
            >
              <a
                href="https://maps.app.goo.gl/iyoA9bjw5LJsXjNB8"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaMapMarkerAlt className="mx-auto mb-4 text-3xl text-blue-600" />
                <h3>Office</h3>
              </a>
            </motion.div>

          </div>
        </section>

        {/* FORM */}
     <section className="py-10 bg-white dark:bg-gray-600">
  <div className="max-w-5xl mx-auto px-6">
    <h2 className="text-3xl font-bold text-center mb-10 text-gray-900 dark:text-white">
      Send Us a Message
    </h2>

    <form
      onSubmit={sendEmail}
      className="grid gap-6 md:grid-cols-2"
    >
      <label className="flex flex-col gap-2 text-sm font-medium text-gray-800 dark:text-white">
        Full Name
        <input
          name="name"
          autoComplete="name"
          required
          className="min-h-12 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-200"
        />
      </label>

      <label className="flex flex-col gap-2 text-sm font-medium text-gray-800 dark:text-white">
        Work Email
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          className="min-h-12 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-200"
        />
      </label>

      <label className="flex flex-col gap-2 text-sm font-medium text-gray-800 dark:text-white">
        Company
        <input
          name="company"
          autoComplete="organization"
          className="min-h-12 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-200"
        />
      </label>

      <label className="flex flex-col gap-2 text-sm font-medium text-gray-800 dark:text-white">
        Phone (optional)
        <input
          type="tel"
          name="phone"
          autoComplete="tel"
          className="min-h-12 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-200"
        />
      </label>

      <label className="flex flex-col gap-2 text-sm font-medium text-gray-800 dark:text-white md:col-span-2">
        How can we help?
        <textarea
          name="message"
          rows="4"
          required
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-200"
        />
      </label>

      <button
        type="submit"
        disabled={isSending}
        className="min-h-12 w-full rounded-lg bg-blue-600 px-8 py-3 text-lg font-semibold text-white transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 md:col-span-2 md:w-auto md:justify-self-center"
      >
        {isSending ? "Sending..." : "Submit"}
      </button>
    </form>
  </div>
</section>

        {/* MAP + CONSULTATION */}
<section
  style={{ backgroundImage: "url('/images/schedule_consultant.jpg')" }}
  className="relative w-full bg-cover bg-center py-20 px-4"
>
  {/* overlay (FIXED properly layered) */}
  <div className="absolute inset-0 bg-black/50 pointer-events-none z-0" />

  <div className="relative z-10 max-w-6xl mx-auto grid gap-10 md:grid-cols-2 items-start">

    {/* LEFT → MAP */}
    <div className="relative z-20">
      <h2 className="mb-6 text-2xl font-bold text-white">
          Our Location
      </h2>

      <iframe
          title="map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d497627.8411701208!2d80.06340834936829!3d12.989911365722172!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52f76bd9c2f359%3A0xce8dc31fdb6a9b84!2sIndran%20Tower!5e0!3m2!1sen!2sus!4v1776076059117!5m2!1sen!2sus"
          className="w-full h-[400px] rounded-2xl shadow-lg"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
      />
    </div>

    {/* RIGHT → CONSULTATION */}
    <div className="relative z-20 flex justify-end">
      <Consultation />
    </div>

  </div>
</section>

      </div>

      <Footer />
    </>
  );
}