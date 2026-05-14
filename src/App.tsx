/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <main className="min-h-screen bg-[#0a0a0c] relative overflow-hidden">
      {/* Background Decor */}
      <div className="bg-orb-1" />
      <div className="bg-orb-2" />

      <Header />
      <Hero />
      <MenuSection />
      
      {/* About Section - Minimalist / Swiss Grid inspiration */}
      <section id="about" className="py-32 px-6 border-y border-white/10 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-[40px] border border-white/10 bg-[#121215]">
              <img 
                src="https://img.freepik.com/premium-photo/sushi-chef-rolling-sushi_1179130-245310.jpg?semt=ais_hybrid&w=740&q=80" 
                alt="Professional Sushi Chef" 
                className="w-full h-full object-cover object-[center_35%]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-12 -right-12 hidden md:block w-64 h-64 glass rounded-[32px] p-8 flex flex-col justify-center">
              <span className="text-5xl font-display italic text-orange-500 mb-2">15+</span>
              <p className="text-sm text-white/40 uppercase tracking-widest font-bold">Лет мастерства</p>
            </div>
          </div>
          
          <div className="space-y-8">
            <div className="mb-2">
              <span className="px-4 py-1.5 bg-orange-500/10 text-orange-400 border border-orange-500/30 rounded-full text-xs font-bold uppercase tracking-[0.2em]">
                Наша философия
              </span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold leading-tight tracking-tighter text-white">
              Свежесть как <br />
              <span className="italic font-display font-medium text-white/60">Главный Приоритет</span>
            </h2>
            <p className="text-white/60 text-lg leading-relaxed font-light">
              В Sushi Zen мы верим, что великая кухня начинается с уважения к продукту. Каждое утро мы лично выбираем морепродукты на лучших рынках, чтобы к вашему столу попало только безупречное качество.
            </p>
            <div className="pt-8 grid grid-cols-2 gap-8 border-t border-white/10">
              <div className="space-y-2">
                <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-2">Традиции</h4>
                <p className="text-white/40 text-sm">Классические рецепты Эдо-суши.</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-2">Инновации</h4>
                <p className="text-white/40 text-sm">Современные вкусовые сочетания.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
