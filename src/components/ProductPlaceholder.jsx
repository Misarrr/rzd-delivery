import React from 'react';
import { Package } from 'lucide-react';
import { CATEGORIES } from '../data/categories.js';

/**
 * Стилизованный SVG-плейсхолдер товара.
 * Отображает крупную иконку категории на фоне декоративных рельс.
 * Цвет иконки уникален для каждой категории; небольшой случайный поворот
 * добавляет разнообразия.
 */
export function ProductPlaceholder({ category, productId }) {
  const cat = CATEGORIES.find(c => c.id === category) || { color: '#999', icon: Package };
  const Icon = cat.icon || Package;
  const hash = productId.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const rotation = (hash % 8) - 4;

  return (
    <div
      className="relative w-full h-full overflow-hidden flex items-center justify-center"
      style={{ background: 'linear-gradient(135deg, #f5f5f5 0%, #fafafa 100%)' }}
    >
      {/* декоративные рельсы внизу */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.06]" preserveAspectRatio="none" viewBox="0 0 100 100">
        <line x1="0" y1="85" x2="100" y2="85" stroke="#000" strokeWidth="0.5" />
        <line x1="0" y1="89" x2="100" y2="89" stroke="#000" strokeWidth="0.5" />
        {[...Array(15)].map((_, i) => (
          <line key={i} x1={i * 7} y1="83" x2={i * 7} y2="91" stroke="#000" strokeWidth="0.3" />
        ))}
      </svg>
      <div className="relative z-10 flex flex-col items-center" style={{ transform: `rotate(${rotation}deg)` }}>
        <div
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center"
          style={{
            backgroundColor: cat.color + '15',
            border: `2px solid ${cat.color}30`,
          }}
        >
          <Icon className="w-8 h-8 sm:w-10 sm:h-10" style={{ color: cat.color }} strokeWidth={1.5} />
        </div>
      </div>
    </div>
  );
}
