import React from 'react';
import { ChevronLeft, ChevronRight, MapPin, Clock, Zap, AlertTriangle } from 'lucide-react';
import { formatDuration } from '../utils/format.js';

export function StationPage({ train, onBack, onSelect }) {
  // Фильтруем: скрываем станции которые поезд уже проехал (arrivalIn < 0)
  const visibleStops = train.stops.filter((s) => s.arrivalIn >= 0);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <button
        onClick={onBack}
        className="flex items-center gap-1 text-sm font-semibold text-neutral-600 hover:text-rzd-red mb-4 transition"
      >
        <ChevronLeft className="w-4 h-4" /> Изменить вагон
      </button>

      <h1 className="text-display text-3xl sm:text-4xl font-bold mb-1">Выберите станцию доставки</h1>
      <p className="text-sm text-neutral-500 mb-6">
        Только станции с остановкой не менее 20 минут поддерживают сервис
      </p>

      {visibleStops.length === 0 && (
        <div className="bg-neutral-50 rounded-xl border border-neutral-200 p-8 text-center text-neutral-500">
          <Clock className="w-8 h-8 mx-auto mb-2 text-neutral-300" />
          <p className="font-semibold">Нет доступных станций</p>
          <p className="text-sm mt-1">Поезд уже проехал все промежуточные остановки</p>
        </div>
      )}

      <div className="space-y-3">
        {visibleStops.map((stop, i) => {
          // Категории по времени прибытия
          const tooLate = stop.arrivalIn < 20;             // < 20 мин — нельзя
          const tight   = stop.arrivalIn < 30;              // 20-29 мин — с доплатой
          const shortStop = stop.stopDuration < 20;         // стоянка < 20 мин — нельзя

          // Станция доступна только если: стоянка ≥ 20 мин и до прибытия ≥ 20 мин
          const available = !tooLate && !shortStop;
          // Приоритетная доставка требуется если 20 ≤ arrivalIn < 30
          const needsPriority = available && tight;

          return (
            <button
              key={i}
              disabled={!available}
              onClick={() => available && onSelect({ ...stop, requiresPriority: needsPriority })}
              className={`w-full bg-white rounded-xl border-2 p-4 sm:p-5 text-left transition-all group animate-slide-up ${
                available
                  ? needsPriority
                    ? 'border-amber-300 hover:border-amber-400 hover:shadow-lg cursor-pointer'
                    : 'border-neutral-200 hover:border-rzd-red hover:shadow-lg cursor-pointer'
                  : 'border-neutral-200 opacity-50 cursor-not-allowed bg-neutral-50'
              }`}
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      available
                        ? needsPriority
                          ? 'bg-amber-100 text-amber-600'
                          : 'bg-rzd-red/10 text-rzd-red'
                        : 'bg-neutral-100 text-neutral-400'
                    }`}
                  >
                    {needsPriority
                      ? <Zap className="w-5 h-5" />
                      : <MapPin className="w-5 h-5" />
                    }
                  </div>

                  <div className="min-w-0">
                    <div className="font-bold text-base sm:text-lg truncate">{stop.city}</div>
                    <div className="text-xs sm:text-sm text-neutral-500 flex items-center gap-2 flex-wrap mt-0.5">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {stop.arrivalIn > 0
                          ? `Прибытие через ${formatDuration(stop.arrivalIn)}`
                          : 'Прибывает сейчас'}
                      </span>
                      <span>·</span>
                      <span className={available ? 'text-emerald-600 font-bold' : 'text-neutral-400'}>
                        стоянка {stop.stopDuration} мин
                      </span>
                    </div>

                    {/* Метки статуса */}
                    {needsPriority && (
                      <div className="flex items-center gap-1 mt-1 text-amber-700 text-xs font-bold">
                        <Zap className="w-3 h-3" />
                        Мало времени — потребуется приоритетная доставка +10%
                      </div>
                    )}
                    {tooLate && !shortStop && (
                      <div className="flex items-center gap-1 mt-1 text-neutral-400 text-xs font-bold">
                        <AlertTriangle className="w-3 h-3" />
                        Слишком мало времени для доставки
                      </div>
                    )}
                    {shortStop && (
                      <div className="flex items-center gap-1 mt-1 text-neutral-400 text-xs font-bold">
                        <AlertTriangle className="w-3 h-3" />
                        Стоянка слишком короткая
                      </div>
                    )}
                  </div>
                </div>

                {available ? (
                  <ChevronRight className={`w-5 h-5 flex-shrink-0 transition ${
                    needsPriority
                      ? 'text-amber-400 group-hover:text-amber-600 group-hover:translate-x-1'
                      : 'text-neutral-400 group-hover:text-rzd-red group-hover:translate-x-1'
                  }`} />
                ) : (
                  <div className="text-xs text-neutral-400 font-bold uppercase flex-shrink-0">
                    недоступно
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
