import React, { useState } from "react";
import { Waves } from "lucide-react";

const Navbar = () => {
  void React;
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Marine Life", id: "marine-life" },
    { name: "Conservation", id: "conservation" },
    { name: "Expeditions", id: "expeditions" },
    { name: "About Us", id: "about" },
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 z-50 w-full border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2.5">
          <button
            onClick={() => scrollToSection("top")}
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary">
              <Waves size={21} className="text-white" strokeWidth={2.2} />
            </div>
            <span className="font-['Merriweather'] text-[22px] font-bold leading-none text-[#0f172a]">
              DeepBlue
            </span>
          </button>

          <div className="hidden items-center gap-10 md:flex">
            <nav className="flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-[15px] font-medium text-secondary transition hover:text-[#0891b2]"
                >
                  {link.name}
                </button>
              ))}
            </nav>

            <button className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0e7490]">
              Subscribe
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#0891b2] md:hidden"
          >
            <div className="flex flex-col items-center justify-center gap-1.5">
              <span
                className={`block h-0.5 w-6 rounded-full bg-white transition-all duration-300 ${
                  isOpen ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-6 rounded-full bg-white transition-all duration-300 ${
                  isOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`block h-0.5 w-6 rounded-full bg-white transition-all duration-300 ${
                  isOpen ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${
          isOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div className="flex h-full w-full">
          <div
            onClick={() => setIsOpen(false)}
            className={`h-full w-[30%] bg-white/20 backdrop-blur-xl transition-all duration-500 ${
              isOpen ? "opacity-100" : "opacity-0"
            }`}
          />

          <div
            className={`h-full w-[70%] rounded-l-3xl bg-white shadow-2xl transition-transform duration-500 ease-in-out ${
              isOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="flex h-full flex-col px-6 pb-8 pt-24">
              <div className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className="text-left text-lg font-medium text-[#0f172a] transition hover:text-[#0891b2]"
                  >
                    {link.name}
                  </button>
                ))}
              </div>

              <div className="mt-auto">
                <button className="w-full rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0e7490]">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;