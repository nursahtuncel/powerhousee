/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Trainer } from "../types";

const TRAINERS: Trainer[] = [
  {
    id: "caner",
    name: "Caner Demir",
    role: "Baş Antrenör",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCy_XH9v0ZtjUCNEjjw1gCf2QG_HI4xpzURHeyYvt2fsbOTidsyVQrJPoUIWCXD-4uTkgO6UZEw3qaqDUfzw1LX1Nw0zlwXpQnK462xkjBweRm7Zwq7qxxQZP-loqoBduVCIwjrJVQJhjCPqkLYeZSKZ5RwJKwwOo31_h4vBMuBmkXqd6YtoUWogyQ1yBy_zHI7vkhCvkiXsOjNuMoQdL9OeRtCsEg8IfAdh7aKaqEAatzzhwkjgs-QDuiwt8lbLR-MGtkSmsxr0oI"
  },
  {
    id: "selin",
    name: "Selin Yılmaz",
    role: "HIIT Uzmanı",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCaZJ-DbhgUacBkdJPoMyeeIRwq3jYqZLsb4mikl1vuR0xrIMHkBG8XCF71Oi2kwTrw2ixc-W9NhU5Vp9UHKfeXYweHOnRngfQacfsoJ-xcgrzTbL8QvWFQ3zqdGQkS5gXdVJBbCag7yq7VyMofgIEDXKDNNM-b2sePSnKx32MqjengCNa1_7oOJ8aQlGcluCpS4buTAEL8kIzX3vNjylnlZyovvzCahElnrEHJbHUfqB1uxy9K4zybyLlhDdFRFWaSKLrPRjGZFAw"
  },
  {
    id: "mert",
    name: "Mert Kaya",
    role: "Güç & Kondisyon",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBtVhRc3jCRj1TDD0GTd8wElPZvXlS9pEPeCLcBtXccJ5kCCy5-xPDwA5u19wiOIjrkeMCkpfPGojvomzIDCqz5VB4sUHKMVE_d-0yRoc5kU-S4odoViFaxsImD_km8r6KAeiKDaJ6jBnCCIRB1R24wJp0trYnrQAiI57k1D0EY-YQWhQyEf1CzgciVV76IUKzBmzu2wGR5tbUoUQoJg27C4xg2irGvUNCAZXSz6DLqlcv3bl83R9JFa_YDDsZuPjT6y4Tfiau0z4c"
  },
  {
    id: "ece",
    name: "Ece Aydın",
    role: "Mobilite & Yoga",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAD1r9_eIudjVnLTp2OvbquZW3AT1U4-668ZaQMoFWmh6dcW_QDBHg29AB2-WaRca4-03Ii0YCs5rv6nLpFrg58agvgudPFIvNwm7K168Wa1qBy4CifJRAlzopTkH4mr-krkvUoGcXWnS-SCGHkWU99hdV55djfN-DtTxI37-3FLMEByxGinwINrR_S2RPEMFkBZ2v84JLQkITNxIbxK0V0XQaCVbRtBJYsIg7AewTUHcvWLKEB5R_O8j2fMm8ZiiTviP4KRnAjaPs"
  }
];

export default function TrainersPage() {
  return (
    <div className="py-24 max-w-7xl mx-auto px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tight">UZMAN EĞİTMENLER</h1>
        <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
          En iyilerle çalışarak en iyi halini keşfet. Uzman kadromuz her adımda seninle.
        </p>
      </motion.div>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
        {TRAINERS.map((trainer, idx) => (
          <motion.div 
            key={trainer.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="group text-center"
          >
            <div className="relative mb-6 mx-auto w-full aspect-square max-w-[300px] overflow-hidden rounded-full border-2 border-transparent group-hover:border-electric-lime transition-colors">
              <img src={trainer.image} alt={trainer.name} className="w-full h-full object-cover" />
            </div>
            <h4 className="text-2xl font-bold text-white">{trainer.name}</h4>
            <p className="text-electric-lime text-base font-medium">{trainer.role}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
