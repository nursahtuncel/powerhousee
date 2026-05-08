/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Program } from "../types";

const PROGRAMS: Program[] = [
  {
    id: "hiit",
    title: "HIIT",
    description: "Yüksek yoğunluklu antrenmanlarla metabolizmanı ateşle ve yağ yakımını maksimize et.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC1OjM9VadqgMGAoEcg24DypzblrxMb6t5VTGrnIzMnSYBx0dSxaoQGTZb0qsMdOy65yddQCu0hCW_uUhpF5Np2p1LnbEvkFI4UYDuBI6UTZScICtmkHMLfGAXP0T1IheB-AE0OSwbtGNjFPMGwTmTtxkkMX4E3UtPPFAqqSg8rjfz6naNAzL-nP2gODOEwRaeMs64GwFmW3zx3qC7qjF-98LumKcoOVARpM4msg7dQjuTk42iWrsNrGQWQM4ktK8UgYoXw9R50miU",
    detailUrl: "#"
  },
  {
    id: "strength",
    title: "Güç Antrenmanı",
    description: "Kas kütleni artır ve temel kuvvetini bilimsel metodlarla bir üst seviyeye taşı.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA-TNg4NkafAxa42e3_xyvJ4EpNfqDtsXyG9xa66nLGXMEcMyB5p2AMIx3Lj4c9PQfwBr9kKmyTFv4fdIaIlbqGsKu_3_xv4Bq0-dP5KQ-dT6nHaNNvC61bvzvjrVKOeDSDjh6y2pSQbBcEsqy9lyr99V9dMehovO7fh7Dap65J-fr22idg0GhGh9UcbgHvoUiZ6lTJCd12wIxb1UJo5nCybTLvqcSzqqaXFD8GMZNhoNA-zSlxp4FfZbh673eJEKuBdb8ZglGj7Cc",
    detailUrl: "#"
  },
  {
    id: "yoga",
    title: "Yoga & Mobilite",
    description: "Esnekliğini artır, zihnini odakla ve antrenman sonrası toparlanma sürecini hızlandır.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAYdViCFc7XH8fuBVuYZz_gkhVbc9_9Msd6J616z0ogoYYj6zALVVV7C4uMbORFlcbhZ4_F5fH2aQC3X1A1sc3-8oDWA9s5JyKGImTZZ4O8SSh7N9J1nbwvk16LNCVhnKpuGQNclqm8HY8VQkTNr38QOeCT5emC9d41Lmt6WgcqhPdBjuUHUYlI7mhM3ytLUigXEpKzq_r_ujysDxKOECmaiQalMcAEc1WrpRZmOIE3Pb7E0En0-h-WPQ9si8pI30S14RdKmbiuHKk",
    detailUrl: "#"
  }
];

export default function ProgramsPage() {
  return (
    <div className="py-24 px-6 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-16"
      >
        <h1 className="text-4xl md:text-6xl font-black mb-2 tracking-tight">PROGRAMLAR</h1>
        <div className="h-1.5 w-24 bg-electric-lime" />
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROGRAMS.map((program, idx) => (
          <motion.div 
            key={program.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group bg-surface-container p-6 rounded-xl border border-transparent hover:border-electric-lime transition-all duration-300"
          >
            <div className="overflow-hidden rounded-lg mb-6 aspect-[4/3]">
              <img 
                src={program.image} 
                alt={program.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <h3 className="text-2xl font-bold mb-4">{program.title}</h3>
            <p className="text-[#c5c9ac] mb-6">{program.description}</p>
            <a href={program.detailUrl} className="inline-flex items-center text-electric-lime font-bold gap-2 hover:translate-x-1 transition-transform">
              DETAYLARI GÖR <ArrowRight size={18} />
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
