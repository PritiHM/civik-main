"use client";

import React from "react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/*  Contact Section */}
      <main className="w-full bg-[#222222]">
        <div className="max-w-3xl mx-auto px-4 py-14 md:py-16">
          <h1 className="text-center text-3xl md:text-4xl font-semibold mb-10">
            Contact Us
          </h1>

          <form className="space-y-6 max-w-xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div className="flex flex-col gap-1">
                <label className="text-sm">Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full rounded-md bg-white text-black px-3 py-2 text-sm outline-none"
                />
              </div>

              {/* Email ID */}
              <div className="flex flex-col gap-1">
                <label className="text-sm">Email ID</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-md bg-white text-black px-3 py-2 text-sm outline-none"
                />
              </div>

              {/* Location */}
              <div className="flex flex-col gap-1">
                <label className="text-sm">Location</label>
                <input
                  type="text"
                  placeholder="Enter your location"
                  className="w-full rounded-md bg-white text-black px-3 py-2 text-sm outline-none"
                />
              </div>

              {/* Phone Number */}
              <div className="flex flex-col gap-1">
                <label className="text-sm">Phone Number</label>
                <input
                  type="tel"
                  placeholder="Enter your number"
                  className="w-full rounded-md bg-white text-black px-3 py-2 text-sm outline-none"
                />
              </div>

              {/* Organization */}
              <div className="flex flex-col gap-1">
                <label className="text-sm">Organization</label>
                <input
                  type="text"
                  placeholder="Enter your organization"
                  className="w-full rounded-md bg-white text-black px-3 py-2 text-sm outline-none"
                />
              </div>

              {/* Designation */}
              <div className="flex flex-col gap-1">
                <label className="text-sm">Designation</label>
                <input
                  type="text"
                  placeholder="Enter your designation"
                  className="w-full rounded-md bg-white text-black px-3 py-2 text-sm outline-none"
                />
              </div>
            </div>

            {/* Comments */}
            <div className="flex flex-col gap-1">
              <label className="text-sm">Your Comments</label>
              <textarea
                rows={4}
                placeholder="Please add your comments"
                className="w-full rounded-md bg-white text-black px-3 py-2 text-sm outline-none resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-2">
              <button
                type="submit"
                className="px-10 py-2 rounded-full bg-white text-black text-sm font-medium hover:bg-gray-200 transition"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
