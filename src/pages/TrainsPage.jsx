import React from 'react';
import { ChevronLeft, ChevronRight, Calendar, Train } from 'lucide-react';

export function TrainsPage({ trains, from, to, date, onBack, onSelect }) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <button
        onClick={onBack}
        className="flex items-center gap-1 text-sm font-semibold text-neutral-600 hover:text-rzd-red mb-4 transition"
      >
        <ChevronLeft className="w-4 h-4" /> Изменить маршрут
      </button>

      <div className="mb-6">
        <h1 className="text-display text-3xl sm:text-5xl font-bold mb-2">
          {from} → {to}
        </h1>
        <div className="text-sm text-neutral-500 flex items-center gap-2 flex-wrap">
          <Calendar className="w-4 h-4" />
          {new Date(date).toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
          <span>·</span>
          <span>{trains.length} поездов</span>
        </div>
      </div>

      <div className="space-y-3">
        {trains.map((t, i) => (
          <button
            key={t.id}
            onClick={() => onSelect(t)}
            className="w-full bg-white rounded-xl border border-neutral-200 hover:border-rzd-red hover:shadow-lg p-4 sm:p-5 text-left transition-all group animate-slide-up"
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <span className="text-xs font-bold uppercase tracking-wider bg-rzd-red/10 text-rzd-red px-2 py-0.5 rounded">
                    № {t.number}
                  </span>
                  <span className="text-sm font-bold text-neutral-800">«{t.name}»</span>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-[auto_1fr_auto] items-center gap-3 sm:gap-6">
                  <div>
                    <div className="text-display text-2xl sm:text-3xl font-bold leading-none">
                      {t.departure}
                    </div>
                    <div className="text-xs text-neutral-500 mt-0.5 truncate">{from}</div>
                  </div>
                  <div className="hidden sm:flex items-center gap-2 text-neutral-400">
                    <div className="h-px bg-neutral-300 flex-1" />
                    <Train className="w-4 h-4" />
                    <span className="text-xs whitespace-nowrap" title="Время в пути">
                      в пути {t.duration}
                    </span>
                    <div className="h-px bg-neutral-300 flex-1" />
                  </div>
                  <div className="sm:hidden text-center text-xs text-neutral-500">
                    <Train className="w-3.5 h-3.5 inline mr-1" />
                    в пути {t.duration}
                  </div>
                  <div className="text-right sm:text-left">
                    <div className="text-display text-2xl sm:text-3xl font-bold leading-none">
                      {t.arrival}
                    </div>
                    <div className="text-xs text-neutral-500 mt-0.5 truncate">{to}</div>
                  </div>
                </div>
              </div>
              <div className="hidden sm:flex flex-col items-end justify-between self-stretch flex-shrink-0">
                <div className="text-xs text-neutral-500">{t.wagons} вагонов</div>
                <ChevronRight className="w-5 h-5 text-neutral-400 group-hover:text-rzd-red group-hover:translate-x-1 transition" />
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
