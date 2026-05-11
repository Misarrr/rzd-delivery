import React from 'react';
import { Check } from 'lucide-react';

export function SuccessPage({ onHome, orderNumber }) {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 sm:py-20 text-center">
      <div className="relative inline-block mb-6">
        <div className="w-24 h-24 rounded-full bg-emerald-500 flex items-center justify-center mx-auto animate-slide-up">
          <Check className="w-12 h-12 text-white" strokeWidth={3} />
        </div>
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-amber-400 rounded-full"
            style={{
              top: '50%',
              left: '50%',
              transform: `rotate(${i * 45}deg) translateY(-60px)`,
              animation: `sparkle 1.5s ${i * 0.1}s infinite`,
            }}
          />
        ))}
      </div>
      <h1
        className="text-display text-4xl sm:text-6xl font-bold mb-3 animate-slide-up"
        style={{ animationDelay: '0.1s' }}
      >
        СПАСИБО!
      </h1>
      <p
        className="text-base sm:text-lg text-neutral-600 mb-2 animate-slide-up"
        style={{ animationDelay: '0.15s' }}
      >
        Заказ {orderNumber} успешно получен
      </p>
      <p
        className="text-sm text-neutral-500 mb-8 animate-slide-up"
        style={{ animationDelay: '0.2s' }}
      >
        Хорошей поездки! Чек отправлен на ваш email.
      </p>
      <button
        onClick={onHome}
        className="h-12 px-8 bg-rzd-red hover:bg-rzd-red-dark text-white rounded-lg font-bold uppercase tracking-wider animate-slide-up"
        style={{ animationDelay: '0.25s' }}
      >
        На главную
      </button>
    </div>
  );
}
