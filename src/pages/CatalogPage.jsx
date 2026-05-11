import React from 'react';
import {
  ChevronLeft, Train, MapPin, Clock, AlertTriangle, Search, Plus, Minus, ShoppingCart,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories.js';
import { ALL_PRODUCTS } from '../data/products.js';
import { ProductPlaceholder } from '../components/ProductPlaceholder.jsx';
import { formatDuration } from '../utils/format.js';

export function CatalogPage({
  station, train, wagon, activeCategory, setActiveCategory, search, setSearch,
  products, unavailable, cart, addToCart, removeFromCart, minutesToArrival, onCart, onBack,
}) {
  const isWarning = minutesToArrival !== null && minutesToArrival < 30 && minutesToArrival >= 20;
  const isCritical = minutesToArrival !== null && minutesToArrival < 20;

  return (
    <div>
      {/* Контекст-бар */}
      <div className="bg-neutral-900 text-white sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3 text-sm">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 hover:text-rzd-red transition flex-shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Сменить станцию</span>
          </button>
          <div className="flex items-center gap-3 sm:gap-5 text-xs sm:text-sm overflow-x-auto scrollbar-hide">
            <div className="flex items-center gap-1.5 whitespace-nowrap">
              <Train className="w-3.5 h-3.5 text-rzd-red" />
              <span className="text-neutral-300">№{train.number}</span>
            </div>
            <div className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="text-neutral-300">Вагон</span>
              <span className="font-bold">{wagon}</span>
            </div>
            <div className="flex items-center gap-1.5 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-rzd-red" />
              <span>{station.city}</span>
            </div>
            <div
              className={`flex items-center gap-1.5 whitespace-nowrap font-bold ${
                isCritical
                  ? 'text-rzd-red animate-pulse'
                  : isWarning
                  ? 'text-amber-400'
                  : 'text-emerald-400'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              {formatDuration(minutesToArrival, { short: true })}
            </div>
          </div>
        </div>
      </div>

      {/* Предупреждение */}
      {isCritical && (
        <div className="bg-rzd-red text-white px-4 py-3 text-sm flex items-center gap-2 animate-slide-up">
          <AlertTriangle className="w-4 h-4 flex-shrink-0" />
          <div>До прибытия меньше 20 минут — оформление новых заказов недоступно</div>
        </div>
      )}
      {isWarning && (
        <div className="bg-amber-100 text-amber-900 px-4 py-3 text-sm flex items-center gap-2 animate-slide-up border-b border-amber-200">
          <AlertTriangle className="w-4 h-4 flex-shrink-0" />
          <div>До прибытия меньше 30 минут — потребуется приоритетная доставка (+10% к стоимости заказа)</div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
          <div>
            <h1 className="text-display text-3xl sm:text-4xl font-bold">
              КАТАЛОГ · {station.city.toUpperCase()}
            </h1>
            <p className="text-xs text-neutral-500 mt-1">
              На этой станции доступно {ALL_PRODUCTS.length - unavailable.size} товаров
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Поиск товара"
              className="w-full h-10 pl-10 pr-3 rounded-lg border-2 border-neutral-200 hover:border-neutral-400 focus:border-rzd-red transition text-sm font-semibold"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
          {/* Категории */}
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="flex lg:flex-col gap-2 overflow-x-auto scrollbar-hide pb-2 lg:pb-0">
              {CATEGORIES.map((c) => {
                const Icon = c.icon;
                const count = ALL_PRODUCTS.filter(
                  (p) => p.cat === c.id && !unavailable.has(p.id)
                ).length;
                if (count === 0) return null; // скрываем пустые категории
                const active = activeCategory === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => setActiveCategory(c.id)}
                    className={`flex-shrink-0 lg:w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border-2 transition-all text-left ${
                      active
                        ? 'border-rzd-red bg-rzd-red/5 text-rzd-red'
                        : 'border-neutral-200 hover:border-neutral-400'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded flex items-center justify-center flex-shrink-0 overflow-hidden border ${
                        active ? 'border-rzd-red' : 'border-neutral-200'
                      }`}
                    >
                      {c.image ? (
                        <img
                          src={c.image}
                          alt={c.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Icon
                          className="w-4 h-4"
                          style={{ color: active ? '#fff' : c.color }}
                          strokeWidth={active ? 2 : 1.7}
                        />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold leading-tight">{c.name}</div>
                      <div className="text-[11px] text-neutral-500">{count} товаров</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Товары */}
          <div>
            {products.length === 0 ? (
              <div className="bg-white border border-neutral-200 rounded-xl p-12 text-center">
                <Search className="w-10 h-10 text-neutral-300 mx-auto mb-3" />
                <p className="text-neutral-500">Ничего не найдено</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                {products.map((p, i) => {
                  const inCart = cart[p.id] || 0;
                  return (
                    <div
                      key={p.id}
                      className="bg-white rounded-xl border border-neutral-200 overflow-hidden flex flex-col animate-fade-in hover:border-rzd-red/50 hover:shadow-md transition-all"
                      style={{ animationDelay: `${i * 0.02}s` }}
                    >
                      <div className="aspect-square overflow-hidden bg-neutral-50">
                        {(() => {
                          const cat = CATEGORIES.find(c => c.id === p.cat);
                          return cat?.image ? (
                            <img
                              src={cat.image}
                              alt={cat.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <ProductPlaceholder category={p.cat} productId={p.id} />
                          );
                        })()}
                      </div>
                      <div className="p-3 flex-1 flex flex-col">
                        {p.brand && (
                          <div className="text-[10px] uppercase font-bold tracking-wider text-neutral-500 mb-0.5 truncate">
                            {p.brand}
                          </div>
                        )}
                        <div className="text-sm font-bold leading-tight mb-1 line-clamp-2">
                          {p.name}
                        </div>
                        <div className="text-xs text-neutral-600 mb-1 line-clamp-2 flex-1">
                          {p.desc}
                        </div>
                        {p.kbju && (
                          <div className="text-[10px] text-neutral-400 mb-2 line-clamp-1">
                            {p.kbju}
                          </div>
                        )}
                        <div className="flex items-end justify-between gap-2 mt-auto">
                          <div className="text-lg font-bold leading-none">{p.price} ₽</div>
                          {inCart ? (
                            <div className="flex items-center bg-rzd-red text-white rounded-lg overflow-hidden">
                              <button
                                onClick={() => removeFromCart(p.id)}
                                className="w-7 h-7 flex items-center justify-center hover:bg-rzd-red-dark"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-6 text-center text-sm font-bold">{inCart}</span>
                              <button
                                onClick={() => addToCart(p.id)}
                                className="w-7 h-7 flex items-center justify-center hover:bg-rzd-red-dark"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => addToCart(p.id)}
                              className="w-9 h-9 rounded-lg bg-rzd-red hover:bg-rzd-red-dark text-white flex items-center justify-center transition shadow-sm hover:shadow-md hover:scale-105"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Floating cart button (мобилка) */}
      {Object.keys(cart).length > 0 && (
        <button
          onClick={onCart}
          className="lg:hidden fixed bottom-4 left-4 right-4 z-30 bg-rzd-red hover:bg-rzd-red-dark text-white rounded-xl px-4 py-3 flex items-center justify-between shadow-2xl animate-slide-up"
        >
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" />
            <span className="font-bold">
              {Object.values(cart).reduce((a, b) => a + b, 0)} товаров
            </span>
          </div>
          <div className="font-bold">К корзине →</div>
        </button>
      )}
    </div>
  );
}
