import React, { useState, useEffect } from 'react';
import {
  ChevronLeft, Mail, Wallet, CreditCard, Smartphone, Package,
  AlertTriangle, Zap, Info, ArrowRight, Check,
} from 'lucide-react';
import { formatPhone, isValidPhone, isValidEmail } from '../utils/format.js';
import { FakeQR } from '../components/Decorations.jsx';

function PayOption({ selected, onClick, icon: Icon, title, text }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full flex items-center gap-3 p-3 rounded-lg border-2 transition text-left ${
        selected ? 'border-rzd-red bg-rzd-red/5' : 'border-neutral-200 hover:border-neutral-400'
      }`}
    >
      <div
        className={`w-10 h-10 rounded flex items-center justify-center flex-shrink-0 ${
          selected ? 'bg-rzd-red text-white' : 'bg-neutral-100 text-neutral-600'
        }`}
      >
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-bold text-sm">{title}</div>
        <div className="text-xs text-neutral-500">{text}</div>
      </div>
      <div
        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
          selected ? 'border-rzd-red bg-rzd-red' : 'border-neutral-300'
        }`}
      >
        {selected && <Check className="w-3 h-3 text-white" />}
      </div>
    </button>
  );
}

export function CheckoutPage({
  items, total, finalTotal, priorityDelivery,
  minutesToArrival, timeStatus,
  email, setEmail, phone, setPhone,
  paymentMethod, setPaymentMethod,
  paymentOnDelivery, setPaymentOnDelivery,
  user, onClose, onSubmit,
  train, wagon, station,
}) {
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');

  // Если юзер залогинен — подставляем его данные при первом монтировании
  useEffect(() => {
    if (user) {
      if (user.email && !email) setEmail(user.email);
      if (user.phone && !phone) setPhone(formatPhone(user.phone));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const handlePhoneChange = (e) => {
    setPhone(formatPhone(e.target.value));
    setPhoneError('');
  };

  const validate = () => {
    let ok = true;
    if (!isValidEmail(email)) {
      setEmailError('Укажите корректный email');
      ok = false;
    } else setEmailError('');
    if (!isValidPhone(phone)) {
      setPhoneError('Укажите корректный номер');
      ok = false;
    } else setPhoneError('');
    return ok;
  };

  const handleSubmit = () => {
    if (validate()) onSubmit({ email, phone });
  };

  const showPriorityOffer = timeStatus.warning === 'tight';

  return (
    <div className="min-h-screen bg-stone-50 animate-fade-in">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onClose}
            className="flex items-center gap-1 text-sm font-semibold text-neutral-600 hover:text-rzd-red"
          >
            <ChevronLeft className="w-4 h-4" />
            Назад в каталог
          </button>
        </div>

        <h1 className="text-display text-3xl sm:text-5xl font-bold mb-2">ОФОРМЛЕНИЕ ЗАКАЗА</h1>
        <p className="text-sm text-neutral-500 mb-6">
          Поезд №{train.number} · вагон {wagon} · станция {station}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
          <div className="space-y-5">
            {/* Контактные данные */}
            <section className="bg-white rounded-xl border border-neutral-200 p-5">
              <h2 className="text-display text-xl font-bold mb-1 flex items-center gap-2">
                <Mail className="w-5 h-5 text-rzd-red" />
                КОНТАКТНЫЕ ДАННЫЕ
              </h2>
              <p className="text-xs text-neutral-500 mb-4">
                На email отправим чек, на номер — статус заказа
              </p>
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1 block">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setEmailError('');
                    }}
                    placeholder="example@mail.ru"
                    className={`w-full h-11 px-3 rounded-lg border-2 transition font-semibold ${
                      emailError ? 'border-rzd-red' : 'border-neutral-200 focus:border-rzd-red'
                    }`}
                  />
                  {emailError && <div className="text-xs text-rzd-red mt-1">{emailError}</div>}
                </div>
                <div>
                  <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1 block">
                    Телефон
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={handlePhoneChange}
                    inputMode="numeric"
                    placeholder="+7 (___) ___-__-__"
                    className={`w-full h-11 px-3 rounded-lg border-2 transition font-semibold ${
                      phoneError ? 'border-rzd-red' : 'border-neutral-200 focus:border-rzd-red'
                    }`}
                  />
                  {phoneError && <div className="text-xs text-rzd-red mt-1">{phoneError}</div>}
                </div>
              </div>
            </section>

            {/* Оплата */}
            <section className="bg-white rounded-xl border border-neutral-200 p-5">
              <h2 className="text-display text-xl font-bold mb-4 flex items-center gap-2">
                <Wallet className="w-5 h-5 text-rzd-red" />
                СПОСОБ ОПЛАТЫ
              </h2>
              <div className="space-y-2">
                <PayOption
                  selected={paymentMethod === 'card' && !paymentOnDelivery}
                  onClick={() => {
                    setPaymentMethod('card');
                    setPaymentOnDelivery(false);
                  }}
                  icon={CreditCard}
                  title="Картой онлайн"
                  text="Visa, Mastercard, МИР"
                />
                <PayOption
                  selected={paymentMethod === 'sbp' && !paymentOnDelivery}
                  onClick={() => {
                    setPaymentMethod('sbp');
                    setPaymentOnDelivery(false);
                  }}
                  icon={Smartphone}
                  title="СБП"
                  text="Система быстрых платежей"
                />
                <PayOption
                  selected={paymentOnDelivery}
                  onClick={() => {
                    setPaymentOnDelivery(true);
                    setPaymentMethod('card');
                  }}
                  icon={Package}
                  title="При получении (только картой)"
                  text="Терминал в ровере"
                />
              </div>

              {/* QR-код для СБП */}
              {paymentMethod === 'sbp' && !paymentOnDelivery && (
                <div className="mt-4 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl border-2 border-cyan-200 p-4 animate-slide-up">
                  <div className="flex items-center gap-3">
                    <div className="bg-white p-2 rounded-lg border border-neutral-200 flex-shrink-0">
                      <FakeQR code={`SBP${finalTotal}`} size={100} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-1">
                        <Smartphone className="w-4 h-4 text-cyan-700" />
                        <div className="font-bold text-sm">Оплата через СБП</div>
                      </div>
                      <div className="text-xs text-neutral-600 mb-2">
                        Отсканируйте QR-код в приложении вашего банка для оплаты {finalTotal} ₽.
                      </div>
                      <div className="text-[10px] text-neutral-500 bg-white rounded px-2 py-1 inline-block">
                        Сбер · Тинькофф · ВТБ · Альфа · и другие
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div className="mt-3 text-xs text-neutral-400 flex items-center gap-1.5">
                <Info className="w-3 h-3" />
                Это концепт-проект — оплата эмулируется
              </div>
            </section>

            {/* Приоритет */}
            {showPriorityOffer && (
              <section className="bg-amber-50 rounded-xl border-2 border-amber-300 p-5 animate-slide-up">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h3 className="font-bold mb-1">Требуется приоритетная доставка</h3>
                    <p className="text-sm text-neutral-700 mb-3">
                      До прибытия {minutesToArrival} мин. При сроках менее 30 минут ровер
                      выезжает в ускоренном режиме — это обязательная доплата +10% к стоимости заказа.
                    </p>
                    <div className="flex items-center gap-2.5 bg-white rounded-lg p-2.5 border border-amber-200">
                      <Zap className="w-4 h-4 text-amber-600" />
                      <span className="text-sm font-bold flex-1">Приоритетная доставка (+10%)</span>
                      <span className="text-xs font-bold text-emerald-600 uppercase">включена</span>
                    </div>
                  </div>
                </div>
              </section>
            )}
          </div>

          {/* Итог */}
          <div className="lg:sticky lg:top-6 lg:self-start">
            <div className="bg-white rounded-xl border border-neutral-200 p-5">
              <h3 className="text-display text-lg font-bold mb-3">ВАШ ЗАКАЗ</h3>
              <div className="max-h-48 overflow-y-auto pr-1 mb-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-start gap-2 py-1.5 text-sm border-b border-neutral-100 last:border-0"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold leading-tight truncate">{item.name}</div>
                      <div className="text-[11px] text-neutral-500">×{item.count}</div>
                    </div>
                    <div className="font-bold whitespace-nowrap">{item.price * item.count} ₽</div>
                  </div>
                ))}
              </div>

              <div className="space-y-1 text-sm">
                <div className="flex justify-between gap-2 text-neutral-600">
                  <span>Сумма</span>
                  <span className="whitespace-nowrap">{total} ₽</span>
                </div>
                {priorityDelivery && (
                  <div className="flex justify-between gap-2 text-amber-700">
                    <span className="flex items-center gap-1">
                      <Zap className="w-3 h-3" />
                      Приоритет +10%
                    </span>
                    <span className="whitespace-nowrap">+{Math.round(total * 0.1)} ₽</span>
                  </div>
                )}
                <div className="flex justify-between gap-2 text-neutral-600">
                  <span>Доставка ровером</span>
                  <span className="text-emerald-600 font-bold whitespace-nowrap">Включена</span>
                </div>
              </div>

              <div className="border-t-2 border-neutral-200 mt-3 pt-3 flex justify-between items-center gap-2">
                <span className="text-sm font-bold">Итого</span>
                <span className="text-display text-3xl font-bold text-rzd-red whitespace-nowrap">{finalTotal} ₽</span>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full h-12 mt-4 bg-rzd-red hover:bg-rzd-red-dark text-white rounded-lg font-bold uppercase tracking-wider transition flex items-center justify-center gap-2"
              >
                {paymentOnDelivery ? 'Подтвердить' : 'Оплатить'} <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-[11px] text-neutral-400 text-center mt-3">
                Нажимая, вы соглашаетесь с условиями сервиса
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
