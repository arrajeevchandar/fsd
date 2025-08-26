"use client";
import { useState } from "react";

export default function Contact() {
  const [faqs, setFaqs] = useState([
    { q: "How do I reset my password?", a: "Go to profile → Reset password. Easy peasy 🍋", open: false },
    { q: "Can I request re-evaluation?", a: "Yes! Submit under Re-eval section. Transparent and fast 📝", open: false },
    { q: "Does ERMS work on mobile?", a: "Absolutely! It’s fully responsive 📱", open: false },
  ]);

  const toggleFAQ = (i) => {
    setFaqs(faqs.map((f, idx) => idx === i ? { ...f, open: !f.open } : f));
  };

  return (
    <div className="space-y-16">
      <section className="text-center">
        <h1 className="text-4xl font-bold text-indigo-700 mb-4">Contact Us 📬</h1>
        <p className="text-gray-700 max-w-2xl mx-auto">
          Got questions? We’ve got memes, answers, and support. Drop us a line
          and let’s make exams less stressful together.
        </p>
      </section>

      {/* Contact Form */}
      <section className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto">
        <form className="space-y-4">
          <input type="text" placeholder="Your Name" className="w-full border rounded-lg p-3" />
          <input type="email" placeholder="Your Email" className="w-full border rounded-lg p-3" />
          <textarea placeholder="Your Message" rows="4" className="w-full border rounded-lg p-3"></textarea>
          <button className="bg-gradient-to-r from-indigo-600 to-pink-600 text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:scale-105 transition">
            Send Message 🚀
          </button>
        </form>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-3xl font-bold text-center text-purple-600 mb-8">FAQ 🤔</h2>
        <div className="space-y-4 max-w-2xl mx-auto">
          {faqs.map((f, i) => (
            <div
              key={i}
              onClick={() => toggleFAQ(i)}
              className="cursor-pointer p-4 border rounded-lg shadow hover:bg-gray-50 transition"
            >
              <h3 className="font-bold flex justify-between items-center">
                {f.q} <span>{f.open ? "🔽" : "▶️"}</span>
              </h3>
              {f.open && <p className="mt-2 text-gray-600">{f.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* Map & Socials */}
      <section className="grid md:grid-cols-2 gap-8 items-center">
        <iframe
          className="w-full h-64 rounded-xl shadow-lg"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.553290041847!2d77.5946!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE3LjgiTiA3N8KwMzUnNDQuNiJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
          allowFullScreen=""
          loading="lazy"
        ></iframe>

        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-indigo-700">Follow us 💜</h3>
          <ul className="space-y-2">
            <li>🐦 <a href="#" className="text-blue-500 hover:underline">Twitter</a></li>
            <li>📘 <a href="#" className="text-blue-700 hover:underline">Facebook</a></li>
            <li>📸 <a href="#" className="text-pink-500 hover:underline">Instagram</a></li>
          </ul>
        </div>
      </section>
    </div>
  );
}
