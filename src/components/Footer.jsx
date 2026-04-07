import React from "react";
import { Waves } from "lucide-react";

const Footer = () => {
  void React;

  return (
    <footer className="bg-dark text-slate-300">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-[1.6fr_1fr_1fr] gap-12">
          
          <div>
            <div className="flex items-center gap-2 text-white mb-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <Waves size={18} className="text-white" />
              </div>
              <span className="font-semibold text-lg">DeepBlue</span>
            </div>

            <p className="text-sm text-muted leading-6 max-w-md">
              Dedicated to exploring and preserving the wonders of our oceans.
              Educate, inspire, protect.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Explore</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li className="hover:text-white transition cursor-pointer">
                Marine Life
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Conservation
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Expeditions
              </li>
              <li className="hover:text-white transition cursor-pointer">
                About Us
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Connect</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li className="hover:text-white transition cursor-pointer">
                Contact
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Write for Us
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Privacy Policy
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Terms of Service
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-5xl px-6 py-4 flex flex-col md:flex-row items-center justify-between text-xs text-muted gap-2 text-center md:text-left">
          <p>© 2026 DeepBlue Blog. All rights reserved.</p>
          <p>Made with 🩵 for the ocean</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;