/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, ChevronLeft, ChevronRight, Info } from "lucide-react";
import { Exercise } from "../types";

const EXERCISES: Exercise[] = [
  // FITNESS
  {
    id: "f1",
    name: "Squat (Çömelme)",
    category: "fitness",
    description: "Alt vücut kuvveti için temel hareket.",
    instruction: "Ayaklarınızı omuz genişliğinde açın. Kalçanızı geriye doğru iterek sanki bir sandalyeye oturuyormuş gibi çömelin. Göğsünüzü dik tutun ve topuklarınızdan güç alarak kalkın.",
    image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "f2",
    name: "Push-up (Şınav)",
    category: "fitness",
    description: "Göğüs, omuz ve arka kolu çalıştıran üst vücut hareketi.",
    instruction: "Ellerinizi omuz genişliğinden biraz daha geniş olacak şekilde yere koyun. Vücudunuzu düz bir hat üzerinde tutarak göğsünüzü yere yaklaştırın ve kollarınızı iterek başlangıç pozisyonuna dönün.",
    image: "https://images.unsplash.com/photo-1598971639058-aba7c09368ee?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "f3",
    name: "Plank",
    category: "fitness",
    description: "Karın ve merkez bölge dayanıklılığı için statik hareket.",
    instruction: "Ön kollarınız ve ayak parmak uçlarınız üzerinde durun. Vücudunuzu başınızdan topuklarınıza kadar dümdüz tutun ve karın kaslarınızı sıkarak bekleyin.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800"
  },
  // YOGA
  {
    id: "y1",
    name: "Aşağı Bakan Köpek (Adho Mukha Svanasana)",
    category: "yoga",
    description: "Tüm vücudu esneten ve enerjiyi artıran temel poz.",
    instruction: "Elleriniz ve ayaklarınız üzerinde durun. Kalçanızı tavana doğru kaldırarak vücudunuzla ters 'V' şekli oluşturun. Ellerinizi yere bastırın ve topuklarınızı yere yaklaştırmaya çalışın.",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "y2",
    name: "Savaşçı I (Virabhadrasana I)",
    category: "yoga",
    description: "Odaklanma, denge ve bacak kuvveti pozu.",
    instruction: "Bir ayağınızla büyük bir adım ileri atın ve dizinizi 90 derece bükün. Arka ayağınızı hafifçe yana çevirin. Kollarınızı gökyüzüne doğru kaldırın ve karşıya bakın.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0e?auto=format&fit=crop&q=80&w=800"
  },
  // PILATES
  {
    id: "p1",
    name: "The Hundred",
    category: "pilates",
    description: "Kan dolaşımını ve merkez bölge kuvvetini artıran ısınma hareketi.",
    instruction: "Sırt üstü yatın, bacaklarınızı 'tabletop' pozisyonuna getirin veya 45 derecede uzatın. Başınızı ve omuzlarınızı kaldırın, kollarınızı yanlarda hızla yukarı aşağı pompalayarak 100 saniye nefes kontrolü yapın.",
    image: "https://images.unsplash.com/photo-1518459031867-a89b944bffe4?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "p2",
    name: "Single Leg Stretch",
    category: "pilates",
    description: "Karın kaslarını izole eden ve esnekliği artıran hareket.",
    instruction: "Sırt üstü yatarken bir dizinizi göğsünüze çekin, diğer bacağınızı ileri uzatın. Her nefes verişte bacakları değiştirin, üst gövdenizi sabit tutun.",
    image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=800"
  }
];

export default function ExerciseGuide() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredExercises = useMemo(() => {
    return EXERCISES.filter(ex => 
      ex.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ex.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredExercises.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredExercises.length) % filteredExercises.length);
  };

  return (
    <div className="py-24 px-6 max-w-7xl mx-auto min-h-[80vh]">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tight">EGZERSİZ REHBERİ</h1>
        <p className="text-lg text-zinc-400 mb-8 max-w-2xl mx-auto">
          Yapmak istediğiniz spor dalını girin ve başlangıç seviyesi hareketlerini keşfedin.
        </p>

        {/* Search Bar */}
        <div className="relative max-w-xl mx-auto mb-16">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
          <input 
            type="text" 
            placeholder="Örn: Fitness, Yoga, Pilates..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentIndex(0);
            }}
            className="w-full bg-surface-dark border border-surface-high rounded-full py-4 px-12 focus:outline-none focus:border-electric-lime transition-colors"
          />
        </div>
      </motion.div>

      {filteredExercises.length > 0 ? (
        <div className="relative group max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={filteredExercises[currentIndex].id}
              initial={{ opacity: 0, scale: 0.95, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95, x: -50 }}
              transition={{ duration: 0.4 }}
              className="bg-surface-high rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
            >
              <div className="grid md:grid-cols-2">
                <div className="h-64 md:h-[450px]">
                  <img 
                    src={filteredExercises[currentIndex].image} 
                    alt={filteredExercises[currentIndex].name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <span className="text-electric-lime font-black uppercase text-xs tracking-widest mb-4 inline-block px-3 py-1 bg-electric-lime/10 rounded-full">
                    {filteredExercises[currentIndex].category}
                  </span>
                  <h2 className="text-3xl md:text-4xl font-black mb-6">
                    {filteredExercises[currentIndex].name}
                  </h2>
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-electric-lime/20 flex items-center justify-center shrink-0">
                        <Info size={20} className="text-electric-lime" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm uppercase text-zinc-400 mb-1">Açıklama</h4>
                        <p className="text-zinc-200">{filteredExercises[currentIndex].description}</p>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm uppercase text-zinc-400 mb-2">Nasıl Yapılır?</h4>
                      <p className="text-zinc-300 leading-relaxed italic">
                        "{filteredExercises[currentIndex].instruction}"
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          {filteredExercises.length > 1 && (
            <>
              <button 
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 md:-translate-x-6 w-12 h-12 bg-electric-lime text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-xl z-20"
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 md:translate-x-6 w-12 h-12 bg-electric-lime text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-xl z-20"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {filteredExercises.map((_, i) => (
              <button 
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-1 transition-all duration-300 rounded-full ${i === currentIndex ? 'w-8 bg-electric-lime' : 'w-2 bg-zinc-700'}`}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-20 bg-surface-high/50 rounded-2xl border border-dashed border-zinc-800">
          <p className="text-zinc-500 italic">Aradığınız kriterde egzersiz bulunamadı. Lütfen "Fitness", "Yoga" veya "Pilates" gibi anahtar kelimeler deneyin.</p>
        </div>
      )}
    </div>
  );
}
