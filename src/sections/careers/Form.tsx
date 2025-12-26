"use client";

import { useState } from "react";

type FormData = {
  name: string;
  email: string;
  phone: string;
  role: string;
  experience: string;
  message: string;
};

export default function Career() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    role: "",
    experience: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Later connect this to API / email / database
    setSubmitted(true);

    setForm({
      name: "",
      email: "",
      phone: "",
      role: "",
      experience: "",
      message: "",
    });
  };

  return (
    <section aria-label="Careers" className="bg-white py-24">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Join Our Team
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            We’re always looking for passionate people to build amazing products with us.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-gray-50 rounded-2xl p-8 shadow-sm">
          {submitted ? (
            <div className="text-center">
              <h2 className="text-xl font-semibold text-green-600">
                Application Submitted Successfully!
              </h2>
              <p className="mt-3 text-gray-600">
                Our team will review your application and contact you soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Enter your full name"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="you@example.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="+91 98765 43210"
                />
              </div>

              {/* Role */}
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Applying For
                </label>
                <select
                  name="role"
                  required
                  value={form.role}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-3 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  <option value="">Select a role</option>
                  <option value="Frontend Developer">Frontend Developer</option>
                  <option value="Backend Developer">Backend Developer</option>
                  <option value="Full Stack Developer">Full Stack Developer</option>
                  <option value="UI/UX Designer">UI/UX Designer</option>
                  <option value="Digital Marketer">Digital Marketer</option>
                  <option value="Intern">Intern</option>
                </select>
              </div>

              {/* Experience */}
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Experience
                </label>
                <select
                  name="experience"
                  required
                  value={form.experience}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-3 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  <option value="">Select experience</option>
                  <option value="Fresher">Fresher</option>
                  <option value="0-1 years">0–1 years</option>
                  <option value="1-3 years">1–3 years</option>
                  <option value="3+ years">3+ years</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Why should we hire you?
                </label>
                <textarea
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
                  placeholder="Briefly describe your skills and motivation"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full inline-flex justify-center items-center px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-lg font-medium transition"
              >
                Submit Application
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
