import React from 'react';
import { Instagram, Facebook, MapPin, Phone, Clock } from 'lucide-react';

const StatusIndicator = () => {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  
  const openingHour = 11;
  const closingHour = 23;
  
  const totalMinutes = hours * 60 + minutes;
  const openingMinutes = openingHour * 60;
  const closingMinutes = closingHour * 60;
  
  if (totalMinutes < openingMinutes) {
    const minutesUntilOpening = openingMinutes - totalMinutes;
    if (minutesUntilOpening <= 30) {
      return (
        <div className="flex items-center gap-4">
          <div className="w-3 h-3 rounded-full bg-orange-500 shadow-lg shadow-orange-500/50 animate-pulse"></div>
          <span className="text-xs text-orange-500 font-medium uppercase tracking-widest">
            Откроемся через {minutesUntilOpening} мин
          </span>
        </div>
      );
    }
    return (
      <div className="flex items-center gap-4">
        <div className="w-3 h-3 rounded-full bg-red-500 shadow-lg shadow-red-500/50"></div>
        <span className="text-xs text-red-500 font-medium uppercase tracking-widest">Откроемся в 11:00</span>
      </div>
    );
  }
  
  if (totalMinutes >= closingMinutes) {
    return (
      <div className="flex items-center gap-4">
        <div className="w-3 h-3 rounded-full bg-red-500 shadow-lg shadow-red-500/50"></div>
        <span className="text-xs text-red-500 font-medium uppercase tracking-widest">Откроемся в 11:00</span>
      </div>
    );
  }
  
  const minutesUntilClosing = closingMinutes - totalMinutes;
  
  if (minutesUntilClosing <= 30) {
    return (
      <div className="flex items-center gap-4">
        <div className="w-3 h-3 rounded-full bg-orange-500 shadow-lg shadow-orange-500/50 animate-pulse"></div>
        <span className="text-xs text-orange-500 font-medium uppercase tracking-widest">
          Закроемся через {minutesUntilClosing} мин
        </span>
      </div>
    );
  }
  
  return (
    <div className="flex items-center gap-4">
      <div className="w-3 h-3 rounded-full bg-green-500 shadow-lg shadow-green-500/50 animate-pulse"></div>
      <span className="text-xs text-green-500 font-medium uppercase tracking-widest">Принимаем заказы</span>
    </div>
  );
};

export const Footer = () => {
  return (
    <footer id="contact" className="bg-white/5 backdrop-blur-xl border-t border-white/10 py-24 px-6 relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center font-bold text-xl shadow-lg shadow-orange-500/20 text-white">禅</div>
            <span className="text-2xl font-bold tracking-tight text-white uppercase italic">
              СУШИ<span className="text-orange-500">ДЗЕН</span>
            </span>
          </div>
          <p className="text-white/40 text-sm leading-relaxed max-w-xs italic font-display">
            Настоящее японское гостеприимство и безупречное качество ингредиентов. Мы заботимся о каждой детали.
          </p>
          <div className="flex space-x-4">
            <a href="https://ibb.co/n8rD5RqG" target="_blank" rel="noopener noreferrer" className="p-2 border border-white/10 rounded-full hover:bg-orange-500 hover:text-white transition-colors">
              <Instagram size={20} />
            </a>
            <a href="https://ibb.co/n8rD5RqG" target="_blank" rel="noopener noreferrer" className="p-2 border border-white/10 rounded-full hover:bg-orange-500 hover:text-white transition-colors">
              <Facebook size={20} />
            </a>
          </div>
        </div>

        {/* Info */}
        <div className="space-y-6">
          <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-white">Контакты</h4>
          <ul className="space-y-4">
            <li className="flex items-start space-x-3 text-white/50 text-sm">
              <MapPin size={18} className="text-orange-500 shrink-0" />
              <span>ул. Большая Никитская, 23 <br />Москва, 125009</span>
            </li>
            <li className="flex items-center space-x-3 text-white/50 text-sm">
              <Phone size={18} className="text-orange-500 shrink-0" />
              <span className="font-semibold text-white">+7 (900) 555-01-23</span>
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div className="space-y-6">
          <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-white">Часы работы</h4>
          <ul className="space-y-4 transition-all">
            <li className="flex items-start space-x-3 text-white/50 text-sm">
              <Clock size={18} className="text-orange-500 shrink-0" />
              <div>
                <p>Ежедневно: 11:00 - 23:00</p>
              </div>
            </li>
          </ul>
        </div>

        {/* Status */}
        <div className="space-y-6">
          <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-white">Статус</h4>
          <StatusIndicator />
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-white/20 text-[10px] uppercase tracking-widest font-bold">© 2026 СУШИ ДЗЕН. Все права защищены.</p>
        <div className="flex space-x-6 text-[10px] uppercase font-bold tracking-widest text-white/20">
          <a href="#" className="hover:text-white transition-colors">Политика конфиденциальности</a>
        </div>
      </div>
    </footer>
  );
};
