import React from 'react';
import { motion } from 'framer-motion';

export const Hero = () => {
  return (
    <section className="relative min-h-[30vh] py-16 flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/80 to-[#0a0a0c] z-10" />
        <img 
          src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=1200&auto=format&fit=crop"
          alt="Premium Sushi"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-20 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-3"
        >
          <span className="px-3 py-1 bg-orange-500/20 text-orange-400 border border-orange-500/30 rounded-full text-[9px] font-bold uppercase tracking-[0.2em]">
            Хит недели
          </span>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold text-white mb-4 leading-[0.9] tracking-tighter"
        >
          Дракон <span className="italic font-display font-medium text-orange-500">с Угрем</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-white/50 text-sm md:text-base max-w-lg mx-auto italic font-display mb-6"
        >
          Премиальный угорь, сливочный сыр и соус унаги в золотистом кунжуте.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          onClick={() => {
            window.dispatchEvent(new CustomEvent('open-menu-item', { detail: 'r14' }));
          }}
          className="px-6 py-2.5 bg-white text-black font-semibold text-sm rounded-full hover:bg-orange-500 hover:text-white transition-colors duration-300"
        >
          Посмотреть позицию
        </motion.button>
      </div>
    </section>
  );
};
