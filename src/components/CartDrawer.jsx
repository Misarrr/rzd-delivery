import React from 'react';
import { ShoppingCart, X, Plus, Minus, Trash2, AlertTriangle, ArrowRight } from 'lucide-react';
import { ProductPlaceholder } from './ProductPlaceholder.jsx';
import { CATEGORIES } from '../data/categories.js';

export function CartDrawer({
  items,
  total,
  onClose,
  addToCart,
  removeFromCart,
  deleteFromCart,
  timeStatus,
  onCheckout,
}) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end animate-fade-in">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div
        className="relative bg-white w-full sm:w-[440px] h-full flex flex-col shadow-2xl"
        style={{ animation: 'slide-up 0.3s ease-out' }}
      >
        <div className="px-5 py-4 border-b-2 border-neutral-200 flex items-center justify-between">
          <h2 className="text-display text-2xl font-bold flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-rzd-red" />
            КОРЗИНА
          </h2>
          <button onClick={onClose} className="w-9 h-9 rounded-lg hover:bg-neutral-100 flex items-center justify-center">
            <X className="w-5 h-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <ShoppingCart className="w-12 h-12 text-neutral-300 mb-3" />
            <p className="text-neutral-500 mb-1 font-semibold">Корзина пуста</p>
            <p className="text-xs text-neutral-400">Добавьте товары из каталога</p>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {items.map((item) => (
                <div key={item.id} className="bg-neutral-50 rounded-lg p-3 flex gap-3">
                  <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                    {(() => {
                      const cat = CATEGORIES.find(c => c.id === item.cat);
                      return cat?.image ? (
                        <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                      ) : (
                        <ProductPlaceholder category={item.cat} productId={item.id} />
                      );
                    })()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold leading-tight mb-0.5 truncate">{item.name}</div>
                    <div className="text-[11px] text-neutral-500 mb-2 truncate">{item.brand}</div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center bg-white border border-neutral-200 rounded-lg overflow-hidden">
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="w-7 h-7 flex items-center justify-center hover:bg-neutral-100"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-sm font-bold">{item.count}</span>
                        <button
                          onClick={() => addToCart(item.id)}
                          className="w-7 h-7 flex items-center justify-center hover:bg-neutral-100"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="font-bold text-sm">{item.price * item.count} ₽</div>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteFromCart(item.id)}
                    className="text-neutral-400 hover:text-rzd-red self-start"
                    title="Удалить"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {timeStatus.warning === 'tight' && (
              <div className="mx-3 mb-2 bg-amber-50 border border-amber-200 rounded-lg p-2.5 text-xs flex gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <div className="text-amber-900">
                  До прибытия меньше 30 минут — заказ будет оформлен с приоритетной доставкой (+10%).
                </div>
              </div>
            )}
            {!timeStatus.ok && (
              <div className="mx-3 mb-2 bg-red-50 border border-red-200 rounded-lg p-2.5 text-xs flex gap-2">
                <AlertTriangle className="w-4 h-4 text-rzd-red flex-shrink-0" />
                <div className="text-red-900">
                  До прибытия меньше 20 минут — ровер не успеет привезти заказ.
                </div>
              </div>
            )}

            <div className="border-t-2 border-neutral-200 p-4 bg-white">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-neutral-500">Итого</span>
                <span className="text-display text-3xl font-bold">{total} ₽</span>
              </div>
              <button
                onClick={onCheckout}
                disabled={!timeStatus.ok}
                className="w-full h-12 bg-rzd-red hover:bg-rzd-red-dark disabled:bg-neutral-300 disabled:cursor-not-allowed text-white rounded-lg font-bold uppercase tracking-wider transition flex items-center justify-center gap-2"
              >
                Оформить заказ <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
