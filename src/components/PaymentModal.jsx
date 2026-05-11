import React, { useState } from 'react';
import { X, CreditCard, Lock, AlertCircle, Loader2, Check } from 'lucide-react';
import {
  formatCardNumber,
  formatCardExpiry,
  formatCardCVC,
  isValidCardNumber,
  isValidCardExpiry,
  getCardBrand,
  maskCardNumber,
} from '../utils/format.js';

export function PaymentModal({ amount, user, onClose, onPaid, onSelectSavedCard }) {
  // Если у пользователя есть сохранённые карты — показываем их
  const savedCards = user?.cards || [];
  const [mode, setMode] = useState(savedCards.length > 0 ? 'saved' : 'new'); // saved | new
  const [selectedSavedCardId, setSelectedSavedCardId] = useState(savedCards[0]?.id || null);

  const [number, setNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [holder, setHolder] = useState('');
  const [saveCard, setSaveCard] = useState(false);
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (processing) return;
    setError('');

    if (mode === 'saved') {
      const card = savedCards.find((c) => c.id === selectedSavedCardId);
      if (!card) {
        setError('Выберите карту');
        return;
      }
      runPayment({ saved: true });
      return;
    }

    // Валидация введённой карты
    if (!isValidCardNumber(number)) {
      setError('Введите корректный номер карты (16 цифр)');
      return;
    }
    if (!isValidCardExpiry(expiry)) {
      setError('Введите корректный срок действия (MM/YY)');
      return;
    }
    if (cvc.length !== 3) {
      setError('Введите CVC/CVV (3 цифры)');
      return;
    }
    if (!holder.trim()) {
      setError('Введите имя владельца');
      return;
    }

    runPayment({
      saved: false,
      saveCard,
      cardData: {
        number: number.replace(/\s/g, ''),
        expiry,
        cvc,
        holder,
        brand: getCardBrand(number),
      },
    });
  };

  const runPayment = (payload) => {
    setProcessing(true);
    // Эмулируем "поход в банк" 1.5 сек
    setTimeout(() => {
      onPaid(payload);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-2xl w-full max-w-md relative shadow-2xl animate-slide-up overflow-hidden">
        {/* Шапка */}
        <div className="bg-gradient-to-br from-rzd-red to-rzd-red-darker text-white p-5 relative">
          <button
            onClick={onClose}
            disabled={processing}
            className="absolute right-4 top-4 w-9 h-9 rounded-lg hover:bg-white/20 flex items-center justify-center disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 mb-2">
            <Lock className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Защищённая оплата</span>
          </div>
          <h2 className="text-display text-3xl font-bold">К ОПЛАТЕ</h2>
          <div className="text-display text-4xl font-bold mt-1">{amount} ₽</div>
        </div>

        <form onSubmit={handleSubmit} className="p-5">
          {/* Переключатель сохранённая / новая карта */}
          {savedCards.length > 0 && (
            <div className="grid grid-cols-2 gap-2 bg-neutral-100 rounded-lg p-1 mb-4">
              <button
                type="button"
                onClick={() => setMode('saved')}
                className={`h-10 rounded flex items-center justify-center text-sm font-bold transition ${
                  mode === 'saved' ? 'bg-white text-rzd-red shadow-sm' : 'text-neutral-500'
                }`}
              >
                Мои карты
              </button>
              <button
                type="button"
                onClick={() => setMode('new')}
                className={`h-10 rounded flex items-center justify-center text-sm font-bold transition ${
                  mode === 'new' ? 'bg-white text-rzd-red shadow-sm' : 'text-neutral-500'
                }`}
              >
                Новая карта
              </button>
            </div>
          )}

          {mode === 'saved' && savedCards.length > 0 ? (
            <div className="space-y-2">
              {savedCards.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedSavedCardId(c.id)}
                  className={`w-full p-3 rounded-lg border-2 transition flex items-center gap-3 text-left ${
                    selectedSavedCardId === c.id
                      ? 'border-rzd-red bg-rzd-red/5'
                      : 'border-neutral-200 hover:border-neutral-400'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-neutral-400 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-sm">{c.label || 'Карта'}</div>
                    <div className="text-xs text-neutral-500 font-mono">
                      {maskCardNumber(c.number)}
                    </div>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                      selectedSavedCardId === c.id
                        ? 'border-rzd-red bg-rzd-red'
                        : 'border-neutral-300'
                    }`}
                  >
                    {selectedSavedCardId === c.id && <Check className="w-3 h-3 text-white" />}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1 block">
                  Номер карты
                </label>
                <input
                  value={number}
                  onChange={(e) => {
                    setNumber(formatCardNumber(e.target.value));
                    setError('');
                  }}
                  inputMode="numeric"
                  placeholder="0000 0000 0000 0000"
                  className="w-full h-11 px-3 rounded-lg border-2 border-neutral-200 focus:border-rzd-red transition font-semibold font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1 block">
                    Срок (MM/YY)
                  </label>
                  <input
                    value={expiry}
                    onChange={(e) => {
                      setExpiry(formatCardExpiry(e.target.value));
                      setError('');
                    }}
                    inputMode="numeric"
                    placeholder="12/28"
                    className="w-full h-11 px-3 rounded-lg border-2 border-neutral-200 focus:border-rzd-red transition font-semibold font-mono"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1 block">
                    CVC/CVV
                  </label>
                  <input
                    value={cvc}
                    onChange={(e) => {
                      setCvc(formatCardCVC(e.target.value));
                      setError('');
                    }}
                    inputMode="numeric"
                    placeholder="•••"
                    type="password"
                    className="w-full h-11 px-3 rounded-lg border-2 border-neutral-200 focus:border-rzd-red transition font-semibold font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1 block">
                  Имя владельца (как на карте)
                </label>
                <input
                  value={holder}
                  onChange={(e) => {
                    setHolder(e.target.value.toUpperCase());
                    setError('');
                  }}
                  placeholder="IVAN IVANOV"
                  className="w-full h-11 px-3 rounded-lg border-2 border-neutral-200 focus:border-rzd-red transition font-semibold uppercase"
                />
              </div>

              {/* Галочка «Сохранить» — только для авторизованных */}
              {user && (
                <label className="flex items-center gap-2.5 cursor-pointer p-2.5 rounded-lg hover:bg-neutral-50">
                  <input
                    type="checkbox"
                    checked={saveCard}
                    onChange={(e) => setSaveCard(e.target.checked)}
                    className="w-4 h-4 accent-rzd-red"
                  />
                  <span className="text-sm">
                    <span className="font-bold">Сохранить карту</span>
                    <span className="text-neutral-500"> для будущих покупок</span>
                  </span>
                </label>
              )}
              {!user && (
                <div className="text-xs text-neutral-500 bg-neutral-50 rounded-lg p-2.5">
                  💡 Войдите в аккаунт, чтобы сохранять карты для быстрой оплаты.
                </div>
              )}
            </div>
          )}

          {error && (
            <div className="mt-3 bg-red-50 border border-red-200 rounded-lg p-2.5 text-xs text-red-700 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={processing}
            className="w-full h-12 mt-4 bg-rzd-red hover:bg-rzd-red-dark disabled:bg-neutral-400 text-white rounded-lg font-bold uppercase tracking-wider transition flex items-center justify-center gap-2"
          >
            {processing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Обработка платежа...
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                Оплатить {amount} ₽
              </>
            )}
          </button>

          <div className="mt-3 text-[11px] text-neutral-400 text-center flex items-center justify-center gap-1">
            <Lock className="w-3 h-3" />
            Это концепт-проект — реального списания не происходит
          </div>
        </form>
      </div>
    </div>
  );
}
