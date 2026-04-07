import React from "react";

const Newsletter = () => {
  void React;

  return (
    <section className="bg-primary py-20 text-center text-white">
      <div className="max-w-3xl mx-auto px-6">
        {/* Title */}
        <h2 className="text-4xl font-bold font-serif mb-4">
          Dive Deeper
        </h2>

  
        <p className="text-slate-200 mb-10 leading-7">
          Join 15,000+ ocean enthusiasts. Get the latest marine biology discoveries and
          conservation news delivered to your inbox weekly.
        </p>


        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
          <input
            type="email"
            placeholder="Enter your email address"
            className="w-full sm:w-87.5 rounded-full bg-white/10 border border-white/20 px-6 py-4 text-white placeholder:text-slate-300 outline-none"
          />

          <button className="rounded-full bg-white px-8 py-4 text-cyan font-semibold hover:bg-slate-100 transition">
            Subscribe
          </button>
        </div>


        <p className="mt-6 text-sm text-cyan-200">
          No spam, ever. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
};

export default Newsletter;