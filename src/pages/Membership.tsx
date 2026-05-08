/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { CheckCircle2, XCircle } from "lucide-react";
import { MembershipPlan } from "../types";

const PLANS: MembershipPlan[] = [
  {
    id: "standart",
    name: "STANDART",
    price: "599",
    features: ["Sınırsız Salon Erişimi", "Soyunma Odası & Duş"],
    unavailableFeatures: ["Grup Dersleri", "Özel Eğitmen Desteği"]
  },
  {
    id: "pro",
    name: "PRO",
    price: "999",
    features: ["Tüm Salonlara Erişim", "Sınırsız Grup Dersleri", "Beslenme Planı"],
    unavailableFeatures: ["Haftalık 1:1 Seans"],
    isPopular: true
  },
  {
    id: "elite",
    name: "ELITE",
    price: "1899",
    features: ["Her Şey Dahil", "7/24 VIP Destek", "Haftalık 2 Özel Seans", "Misafir Getirme Hakkı"],
    unavailableFeatures: []
  }
];

export default function MembershipPage() {
  return (
    <div className="py-24 px-6 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16 flex flex-col items-center"
      >
        <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tight italic">ÜYELİK PAKETLERİ</h1>
        <div className="h-1.5 w-32 bg-electric-lime" />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-8">
        {PLANS.map((plan) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10 }}
            className={`p-8 rounded-xl border flex flex-col relative ${
              plan.isPopular 
              ? "bg-surface-high border-electric-lime shadow-[0_0_30px_rgba(209,255,0,0.1)] scale-105" 
              : "bg-surface-dark border-surface-high"
            }`}
          >
            {plan.isPopular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-electric-lime text-black text-[10px] font-black py-1.5 px-4 rounded tracking-widest uppercase">
                POPÜLER
              </div>
            )}
            <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
            <div className="text-5xl font-black mb-8">
              ₺{plan.price}<span className="text-sm font-light text-[#c5c9ac]">/AY</span>
            </div>
            
            <ul className="space-y-4 mb-10 flex-grow">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm">
                  <CheckCircle2 size={16} className="text-electric-lime shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
              {plan.unavailableFeatures.map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm opacity-30">
                  <XCircle size={16} className="shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <button className={`w-full py-4 rounded font-bold uppercase transition-all ${
              plan.isPopular 
              ? "bg-electric-lime text-black hover:brightness-110" 
              : "border-2 border-white text-white hover:bg-white hover:text-black"
            }`}>
              {plan.isPopular ? "HEMEN BAŞLA" : "SEÇ"}
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
