import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MENU_ITEMS, Category, MenuItem } from '../constants';
import { Star, X } from 'lucide-react';

export const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [userRatings, setUserRatings] = useState<Record<string, number>>(() => {
    try {
      const saved = sessionStorage.getItem('dishRatings');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const handleRate = (rating: number) => {
    if (!selectedItem) return;
    
    const newRatings = { ...userRatings, [selectedItem.id]: rating };
    setUserRatings(newRatings);
    sessionStorage.setItem('dishRatings', JSON.stringify(newRatings));
  };

  useEffect(() => {
    const handleOpenItem = (e: any) => {
      const id = e.detail;
      const item = MENU_ITEMS.find(i => i.id === id);
      if (item) {
        setActiveCategory('All');
        setSelectedItem(item);
        const menuSection = document.getElementById('menu');
        if (menuSection) {
          menuSection.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };
    window.addEventListener('open-menu-item', handleOpenItem);
    return () => window.removeEventListener('open-menu-item', handleOpenItem);
  }, []);

  const categories: (Category | 'All')[] = ['All', 'Rolls', 'Nigiri', 'Sets', 'Drinks'];

  const premiumKeywords = ['премиум', 'люкс', 'трюфель', 'опаленный', 'дракон', 'золотой', 'черный'];
  const isPremium = (item: MenuItem) => premiumKeywords.some(keyword => item.name.toLowerCase().includes(keyword));

  const getPriority = (item: MenuItem) => {
    let score = 0;
    if (isPremium(item)) score += 100;
    if (item.isPopular) score += 50;
    score += item.rating;
    return score;
  };

  const searchedItems = MENU_ITEMS.filter(item => {
    const query = searchQuery.toLowerCase();
    if (item.category === 'Sets') {
      return item.name.toLowerCase().includes(query) || item.description.toLowerCase().includes(query);
    }
    return item.name.toLowerCase().includes(query);
  });

  const filteredItems = (activeCategory === 'All' 
    ? searchedItems 
    : searchedItems.filter(item => item.category === activeCategory)
  ).sort((a, b) => getPriority(b) - getPriority(a));

  return (
    <section id="menu" className="py-16 px-4 bg-[#0a0a0c] relative z-10">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tighter text-white">Наше Меню</h2>
          <div className="w-10 h-[2px] bg-orange-500 mx-auto mb-8" />
          
          <div className="max-w-md mx-auto px-4">
            <input 
              type="text" 
              placeholder="Поиск"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 text-[10px] font-bold uppercase tracking-widest transition-all duration-300 rounded-full border backdrop-blur-md ${
                activeCategory === cat 
                  ? 'bg-orange-500 text-white border-orange-500 shadow-lg shadow-orange-500/20' 
                  : 'bg-white/5 text-white/40 border-white/10 hover:border-white/30 hover:text-white'
              }`}
            >
              {cat === 'All' ? 'Все' : cat === 'Rolls' ? 'Роллы' : cat === 'Nigiri' ? 'Нигири' : cat === 'Sets' ? 'Сеты' : 'Напитки'}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div 
            key={activeCategory}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3"
          >
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="group relative bg-[#121215] border border-white/5 rounded-[20px] p-2 flex flex-col justify-between hover:bg-[#1a1a1e] hover:border-orange-500/30 transition-all duration-300 cursor-pointer"
              >
                {/* Popular Badge */}
                {item.isPopular && (
                  <div className="absolute top-2 right-2 z-10 bg-orange-500 text-white text-[8px] uppercase font-bold px-2 py-0.5 tracking-wider rounded-full">
                    ХИТ
                  </div>
                )}

                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden rounded-[14px] mb-2 bg-[#1a1a1c]">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Rating in Bottom Left */}
                  <div className="absolute bottom-1.5 left-1.5 z-10 flex items-center gap-1 bg-black/80 px-1.5 py-0.5 rounded-md border border-white/10">
                    <Star size={8} className="fill-orange-500 text-orange-500" />
                    <span className="text-[10px] font-bold text-white">{item.rating}</span>
                  </div>

                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="flex-1 flex flex-col justify-between px-1 pb-1">
                  <div>
                    <h3 className="text-xs md:text-sm font-bold mb-0.5 tracking-tight line-clamp-1 text-white">{item.name}</h3>
                    <p className="hidden md:block text-white/40 text-[9px] leading-tight line-clamp-1 mb-2">
                      Нажмите для деталей
                    </p>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-white tracking-tight">{item.price}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Modal for Dish Details */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-[100] p-4 md:p-8 overflow-y-auto flex items-start justify-center">
            {/* Background Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
            />
            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg bg-[#121215] border border-white/10 rounded-[32px] overflow-hidden flex flex-col my-auto shadow-2xl z-10"
            >
              <div className="w-full h-64 md:h-80 overflow-hidden shrink-0">
                <img 
                  src={selectedItem.image} 
                  alt={selectedItem.name} 
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 md:p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-1 tracking-tighter">{selectedItem.name}</h3>
                    <div className="flex items-center gap-1.5 text-orange-500">
                      <Star size={16} className="fill-current" />
                      <span className="font-bold">{selectedItem.rating}</span>
                    </div>
                  </div>
                  <span className="text-xl md:text-2xl font-bold text-white">{selectedItem.price}</span>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/40 mb-3">Описание и состав</h4>
                    <p className="text-white/70 leading-relaxed font-light italic font-display text-base md:text-lg">
                      {selectedItem.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/40 mb-2">Оцените блюдо</h4>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => handleRate(star)}
                          className="transition-transform active:scale-90 hover:scale-110 cursor-pointer"
                        >
                          <Star 
                            size={28} 
                            className={`${star <= (userRatings[selectedItem.id] || 0) ? 'fill-orange-500 text-orange-500' : 'text-white/10'}`} 
                          />
                        </button>
                      ))}
                    </div>
                    {userRatings[selectedItem.id] && (
                      <p className="text-xs text-orange-500 mt-2 font-medium">Спасибо за вашу оценку!</p>
                    )}
                  </div>

                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedItem(null);
                    }}
                    className="w-full py-4 bg-white/5 hover:bg-white/10 text-white/60 font-bold rounded-2xl border border-white/10 transition-all duration-300 relative z-30"
                  >
                    Вернуться к меню
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
