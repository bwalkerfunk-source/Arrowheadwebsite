"use client";

import Link from "next/link";
import { FormEvent } from "react";

export function ContactSection() {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  return (
    <section id="contact" className="bg-[#f0f7fa] py-20">
      <div className="max-w-[1320px] mx-auto px-5">
        <div className="flex flex-col md:flex-row gap-20">
          <div className="flex-1">
            <h2 className="text-[40px] font-bold text-[#1e5f7a] mb-6">
              Contact Us
            </h2>
            <div className="grid grid-cols-2 gap-x-8 gap-y-4 mb-8">
              <div>
                <p className="font-bold text-[18px] text-[#1e5f7a]">
                  Front Desk Phone
                </p>
                <p className="text-[18px] text-[#1e5f7a]">(770) 478-3013</p>
                <p className="font-bold text-[18px] text-[#1e5f7a] mt-4">
                  24/7 Admission Support
                </p>
                <p className="text-[18px] text-[#1e5f7a]">
                  Tel: (770) 478-3013
                </p>
              </div>
              <div>
                <p className="font-bold text-[18px] text-[#1e5f7a]">
                  Street Address
                </p>
                <p className="text-[18px] text-[#1e5f7a]">239 Arrowhead Blvd</p>
                <p className="text-[18px] text-[#1e5f7a]">
                  Jonesboro, GA 30236
                </p>
              </div>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=239+Arrowhead+Blvd+Jonesboro+GA+30236"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1e5f7a] text-white rounded-[57px] pl-6 pr-12 py-3 text-[18px] font-bold uppercase inline-flex items-center gap-2 hover:opacity-90 transition-opacity mb-4"
            >
              VIEW MAP AND DIRECTIONS →
            </a>
          </div>
          <div className="flex-1">
            <h2 className="text-[40px] font-bold text-[#1e5f7a] mb-4">
              Get In Touch
            </h2>
            <p className="text-[18px] mb-4 text-[#1e5f7a]">
              Fields marked with an <span className="text-red-600">*</span> are
              required
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label
                  htmlFor="fullName"
                  className="font-bold text-[18px] text-[#1e5f7a] block mb-1"
                >
                  Full Name <span className="text-red-600">*</span>
                </label>
                <input
                  id="fullName"
                  type="text"
                  placeholder="Jane"
                  required
                  className="w-full border border-gray-300 rounded p-3 text-[18px] focus:outline-none focus:border-[#1e5f7a]"
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="font-bold text-[18px] text-[#1e5f7a] block mb-1"
                >
                  Phone Number <span className="text-red-600">*</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="(000)-000-0000"
                  required
                  className="w-full border border-gray-300 rounded p-3 text-[18px] focus:outline-none focus:border-[#1e5f7a]"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="font-bold text-[18px] text-[#1e5f7a] block mb-1"
                >
                  Message <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="message"
                  placeholder="Enter text here"
                  rows={8}
                  required
                  className="w-full border border-gray-300 rounded p-3 text-[18px] focus:outline-none focus:border-[#1e5f7a]"
                />
              </div>
              <div>
                <button
                  type="submit"
                  className="bg-[#1e5f7a] text-white rounded-[57px] pl-6 pr-12 py-3 text-[18px] font-bold uppercase inline-flex items-center gap-2 hover:opacity-90 transition-opacity"
                >
                  SUBMIT →
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
