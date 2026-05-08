/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYlIofCAOZnyZIyIbTRCxXPafxFleyxLKKGX8ZnUYOTZzj4vvLp9wsJLMMVE2ogpu5Dh-q4pxYcXUwshtRRBzpoEcFkHFOpVuP9DBtgatZKT4eWAF7UCqRO0HfTxDLgy4Te--OlcIudFv28Z9gVPp3BcMiCmiK74lSo1BKCuq1a3qH155XEWsUEIzeR2eyU-IFrMLQXc3jZpYpsElCsEMYbur0cdmnuBVR5pecZGBaJ0aaG9Uv75MmO9wYloIEZaZmdADoPw7dEO0"
          alt="Hero Athlete"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-6 max-w-4xl"
      >
        <h1 className="text-[12vw] md:text-8xl font-black leading-none tracking-tighter mb-6">
          LİMİTLERİNİ <span className="text-electric-lime italic">ZORLA</span>
        </h1>
        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-10">
          Türkiye'nin en seçkin performans merkezi. Güç, hassasiyet ve disiplinle hedeflerine ulaş.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link to="/membership" className="bg-electric-lime text-black font-black py-4 px-12 rounded-lg glow-lime hover:scale-105 transition-transform uppercase text-center">
            HEMEN KATIL
          </Link>
          <Link to="/programs" className="border border-white/30 text-white font-bold py-4 px-12 rounded-lg hover:bg-white/10 transition-all uppercase text-center">
            KEŞFET
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
