import React from 'react';
import { ChevronLeft, Info } from 'lucide-react';

export function WagonPage({ train, onBack, onSelect }) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <button
        onClick={onBack}
        className="flex items-center gap-1 text-sm font-semibold text-neutral-600 hover:text-rzd-red mb-4 transition"
      >
        <ChevronLeft className="w-4 h-4" /> Другой поезд
      </button>

      <h1 className="text-display text-3xl sm:text-4xl font-bold mb-1">Выберите вагон</h1>
      <p className="text-sm text-neutral-500 mb-8">
        Поезд № <span className="font-bold text-rzd-red">{train.number}</span> «{train.name}» ·{' '}
        {train.from} → {train.to}
      </p>

      <div className="bg-white rounded-xl border border-neutral-200 p-4 sm:p-6 overflow-x-auto">
        <div className="relative min-w-max">
          {/* Рельсы — позиционируем АБСОЛЮТНО под колёсами (центр колёс на ~48px от верха SVG) */}
          <div className="absolute left-0 right-0 bottom-1 h-3 z-0">
            <div className="absolute top-0 left-0 right-0 h-px bg-neutral-300" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-neutral-300" />
            <div
              className="h-full"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(90deg, transparent 0 8px, #d4d4d4 8px 9px, transparent 9px 16px)',
              }}
            />
          </div>

          <div className="flex items-end gap-2 mb-2 relative z-10">
          {/* Локомотив */}
          <div className="flex-shrink-0">
            <svg width="80" height="60" viewBox="0 0 80 60">
              {/* Корпус с наклонным фронтом */}
              <path d="M 4 22 L 14 12 L 70 12 L 70 42 L 4 42 Z" fill="#E21A1A" />
              {/* Окна кабины */}
              <rect x="20" y="16" width="14" height="10" fill="rgba(255,255,255,0.6)" rx="1" />
              <rect x="38" y="16" width="14" height="10" fill="rgba(255,255,255,0.6)" rx="1" />
              {/* Фара */}
              <circle cx="9" cy="32" r="3" fill="#FFD700" />
              {/* Полоса по борту */}
              <rect x="4" y="30" width="66" height="2" fill="rgba(255,255,255,0.4)" />
              {/* Колёса */}
              <circle cx="20" cy="48" r="6" fill="#1a1a1a" />
              <circle cx="20" cy="48" r="3" fill="#444" />
              <circle cx="55" cy="48" r="6" fill="#1a1a1a" />
              <circle cx="55" cy="48" r="3" fill="#444" />
            </svg>
          </div>
          {/* Вагоны */}
          {Array.from({ length: train.wagons }).map((_, idx) => {
            const w = idx + 1;
            return (
              <button
                key={w}
                onClick={() => onSelect(w)}
                className="group flex-shrink-0 hover:-translate-y-1 transition-transform"
                title={`Вагон ${w}`}
              >
                <svg width="80" height="60" viewBox="0 0 80 60">
                  <rect
                    x="4"
                    y="14"
                    width="72"
                    height="28"
                    rx="2"
                    fill="#fff"
                    stroke="#E21A1A"
                    strokeWidth="2"
                    className="group-hover:fill-rzd-red/10 transition"
                  />
                  {[10, 22, 34, 46, 58].map((x) => (
                    <rect
                      key={x}
                      x={x}
                      y="19"
                      width="9"
                      height="10"
                      fill="#E21A1A"
                      opacity="0.3"
                      className="group-hover:opacity-50 transition"
                    />
                  ))}
                  <text
                    x="40"
                    y="38"
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="bold"
                    fill="#E21A1A"
                    fontFamily="Bebas Neue"
                  >
                    {w}
                  </text>
                  <circle cx="20" cy="48" r="6" fill="#1a1a1a" />
                  <circle cx="20" cy="48" r="3" fill="#444" />
                  <circle cx="60" cy="48" r="6" fill="#1a1a1a" />
                  <circle cx="60" cy="48" r="3" fill="#444" />
                </svg>
              </button>
            );
          })}
        </div>
        </div>

        <p className="text-xs text-neutral-500 mt-4 text-center">
          Прокрутите вправо, чтобы увидеть все вагоны · кликните по вагону, чтобы выбрать его
        </p>
      </div>

      <div className="mt-6 text-sm text-neutral-600 bg-amber-50 border border-amber-200 rounded-lg p-3 flex gap-2">
        <Info className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
        <div>
          Номер вагона нужен, чтобы ровер подъехал прямо к нужному месту посадки. Уточните номер вагона на вашем билете.
        </div>
      </div>
    </div>
  );
}
