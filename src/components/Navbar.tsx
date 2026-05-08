/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Dumbbell, Users, Award, Mail, BookOpen } from "lucide-react";

export default function Navbar() {
  const location = useLocation();

  const NavItem = ({ to, icon, label }: { to: string, icon: React.ReactNode, label: string }) => {
    const isActive = location.pathname === to;
    return (
      <Link 
        to={to} 
        className={`flex flex-col items-center gap-1 transition-colors ${isActive ? "text-electric-lime" : "text-[#666] hover:text-white"}`}
      >
        {icon}
        <span className="text-[10px] font-bold uppercase tracking-tighter">{label}</span>
      </Link>
    );
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-black/90 backdrop-blur-md border-b border-surface-high px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-black text-electric-lime italic tracking-tighter">
          POWERHOUSE
        </Link>
        <nav className="hidden md:flex gap-8 items-center font-bold text-xs uppercase tracking-widest">
          <Link to="/programs" className={`hover:text-electric-lime transition-colors ${location.pathname === '/programs' ? 'text-electric-lime' : ''}`}>PROGRAMS</Link>
          <Link to="/trainers" className={`hover:text-electric-lime transition-colors ${location.pathname === '/trainers' ? 'text-electric-lime' : ''}`}>TRAINERS</Link>
          <Link to="/membership" className={`hover:text-electric-lime transition-colors ${location.pathname === '/membership' ? 'text-electric-lime' : ''}`}>PLANS</Link>
          <Link to="/exercises" className={`hover:text-electric-lime transition-colors ${location.pathname === '/exercises' ? 'text-electric-lime' : ''}`}>GUIDE</Link>
        </nav>
        <button className="bg-electric-lime text-black px-6 py-2 rounded font-bold text-sm tracking-wide uppercase hover:scale-105 transition-transform md:block hidden">
          JOIN NOW
        </button>
        <button className="bg-electric-lime text-black px-4 py-2 rounded font-bold text-xs uppercase md:hidden">
          JOIN
        </button>
      </header>

      {/* Mobile Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-surface-dark border-t border-surface-high py-3 px-6 md:hidden flex justify-around items-center">
        <NavItem to="/programs" icon={<Dumbbell size={20} />} label="Programs" />
        <NavItem to="/exercises" icon={<BookOpen size={20} />} label="Guide" />
        <NavItem to="/membership" icon={<Award size={20} />} label="Plans" />
        <NavItem to="/contact" icon={<Mail size={20} />} label="Contact" />
      </nav>
    </>
  );
}
