import React from 'react';
import { ShoppingCart, User } from 'lucide-react';
import { RoverLogo } from './RoverLogo.jsx';

export function Header({ user, onAuth, onProfile, cartCount, onCart, onHome, showCart }) {
  return (
    <header className="sticky top-0 z-40 bg-white border-b-2 border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <button onClick={onHome} className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-rzd-red rounded flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
            <RoverLogo size={28} className="text-white" variant="simple" />
          </div>
          <div className="text-left hidden xs:block sm:block">
            <div className="text-display text-xl leading-none text-rzd-red font-bold">РЖД ДОСТАВКА</div>
            <div className="text-[10px] text-neutral-500 font-semibold tracking-wider uppercase">экстренная помощь · ровер на перрон</div>
          </div>
          <div className="text-display text-lg text-rzd-red font-bold xs:hidden sm:hidden">РЖД</div>
        </button>

        <div className="flex items-center gap-2">
          {showCart && (
            <button
              onClick={onCart}
              className="relative h-10 px-3 sm:px-4 rounded bg-rzd-red hover:bg-rzd-red-dark text-white flex items-center gap-2 transition-colors"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline text-sm font-bold">Корзина</span>
              {cartCount > 0 && (
                <span className="bg-white text-rzd-red text-xs font-bold rounded-full min-w-[20px] h-5 px-1.5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          )}
          {user ? (
            <button
              onClick={onProfile}
              className="h-10 px-3 sm:px-4 rounded bg-neutral-100 hover:bg-neutral-200 flex items-center gap-2 transition"
            >
              <div className="w-7 h-7 rounded-full bg-rzd-red text-white flex items-center justify-center text-xs font-bold">
                {user.name[0].toUpperCase()}
              </div>
              <span className="hidden sm:inline text-sm font-semibold">{user.name}</span>
            </button>
          ) : (
            <button
              onClick={onAuth}
              className="h-10 px-3 sm:px-4 rounded border-2 border-neutral-300 hover:border-rzd-red hover:text-rzd-red flex items-center gap-2 transition text-sm font-semibold"
            >
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">Войти</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
