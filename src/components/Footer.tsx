/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="py-16 px-6 bg-black border-t border-surface-high">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="text-xl font-black text-electric-lime italic tracking-tighter">
          POWERHOUSE PRECISION
        </div>
        <div className="flex gap-8 text-xs font-light tracking-widest text-[#666]">
          <a href="#" className="hover:text-electric-lime underline transition-colors">Privacy</a>
          <a href="#" className="hover:text-electric-lime underline transition-colors">Terms</a>
          <a href="#" className="hover:text-electric-lime underline transition-colors">Cookies</a>
        </div>
        <p className="text-xs text-[#666]">© 2024 POWERHOUSE PRECISION. ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  );
}
