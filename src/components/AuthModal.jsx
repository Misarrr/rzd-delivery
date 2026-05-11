import React, { useState } from 'react';
import { X, Mail, Phone, AlertCircle } from 'lucide-react';
import { RoverLogo } from './RoverLogo.jsx';
import { registerUser, loginUser } from '../utils/userStore.js';
import { formatPhone, isValidPhone, isValidEmail, cleanPhone } from '../utils/format.js';

export function AuthModal({ mode, setMode, onClose, onLoggedIn }) {
  const [contactType, setContactType] = useState('email'); // email | phone
  const [name, setName] = useState('');
  const [emailValue, setEmailValue] = useState('');
  const [phoneValue, setPhoneValue] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handlePhoneChange = (e) => {
    setPhoneValue(formatPhone(e.target.value));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const login = contactType === 'email' ? emailValue.trim() : cleanPhone(phoneValue);

    if (contactType === 'email' && !isValidEmail(login)) {
      setError('Введите корректный email');
      return;
    }
    if (contactType === 'phone' && !isValidPhone(phoneValue)) {
      setError('Введите корректный телефон');
      return;
    }

    let result;
    if (mode === 'register') {
      if (!name.trim()) { setError('Введите имя'); return; }
      result = await registerUser({ name: name.trim(), login, password, contactType });
    } else {
      result = await loginUser({ login, password });
    }

    if (!result.ok) { setError(result.error); return; }
    onLoggedIn(result.user);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-2xl w-full max-w-md p-6 sm:p-8 relative shadow-2xl animate-slide-up">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 w-9 h-9 rounded-lg hover:bg-neutral-100 flex items-center justify-center"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-14 h-14 bg-rzd-red rounded-xl flex items-center justify-center mb-4">
          <RoverLogo size={40} className="text-white" variant="simple" />
        </div>
        <h2 className="text-display text-3xl font-bold mb-1">
          {mode === 'login' ? 'ВХОД' : 'РЕГИСТРАЦИЯ'}
        </h2>
        <p className="text-sm text-neutral-500 mb-5">
          {mode === 'login'
            ? 'Войдите в личный кабинет РЖД Доставки'
            : 'Создайте аккаунт для удобного управления заказами'}
        </p>

        {/* Переключатель email / телефон */}
        <div className="grid grid-cols-2 gap-2 bg-neutral-100 rounded-lg p-1 mb-4">
          <button
            type="button"
            onClick={() => {
              setContactType('email');
              setError('');
            }}
            className={`h-10 rounded flex items-center justify-center gap-1.5 text-sm font-bold transition ${
              contactType === 'email' ? 'bg-white text-rzd-red shadow-sm' : 'text-neutral-500'
            }`}
          >
            <Mail className="w-4 h-4" />
            Email
          </button>
          <button
            type="button"
            onClick={() => {
              setContactType('phone');
              setError('');
            }}
            className={`h-10 rounded flex items-center justify-center gap-1.5 text-sm font-bold transition ${
              contactType === 'phone' ? 'bg-white text-rzd-red shadow-sm' : 'text-neutral-500'
            }`}
          >
            <Phone className="w-4 h-4" />
            Телефон
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {mode === 'register' && (
            <div>
              <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1 block">
                Имя
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full h-11 px-3 rounded-lg border-2 border-neutral-200 focus:border-rzd-red transition font-semibold"
                placeholder="Иван"
              />
            </div>
          )}

          {contactType === 'email' ? (
            <div>
              <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1 block">
                Email
              </label>
              <input
                type="email"
                value={emailValue}
                onChange={(e) => {
                  setEmailValue(e.target.value);
                  setError('');
                }}
                required
                className="w-full h-11 px-3 rounded-lg border-2 border-neutral-200 focus:border-rzd-red transition font-semibold"
                placeholder="example@mail.ru"
              />
            </div>
          ) : (
            <div>
              <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1 block">
                Телефон
              </label>
              <input
                type="tel"
                value={phoneValue}
                onChange={handlePhoneChange}
                required
                inputMode="numeric"
                className="w-full h-11 px-3 rounded-lg border-2 border-neutral-200 focus:border-rzd-red transition font-semibold"
                placeholder="+7 (___) ___-__-__"
              />
            </div>
          )}

          <div>
            <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1 block">
              Пароль
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              required
              className="w-full h-11 px-3 rounded-lg border-2 border-neutral-200 focus:border-rzd-red transition font-semibold"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-2.5 text-xs text-red-700 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full h-12 bg-rzd-red hover:bg-rzd-red-dark text-white rounded-lg font-bold uppercase tracking-wider transition mt-2"
          >
            {mode === 'login' ? 'Войти' : 'Создать аккаунт'}
          </button>
        </form>

        <div className="text-center text-sm text-neutral-500 mt-4">
          {mode === 'login' ? 'Нет аккаунта?' : 'Уже есть аккаунт?'}{' '}
          <button
            onClick={() => {
              setMode(mode === 'login' ? 'register' : 'login');
              setError('');
            }}
            className="text-rzd-red font-bold hover:underline"
          >
            {mode === 'login' ? 'Зарегистрироваться' : 'Войти'}
          </button>
        </div>

        <div className="mt-4 text-[11px] text-neutral-400 text-center">
          Это концепт-проект. Данные хранятся локально в вашем браузере.
        </div>
      </div>
    </div>
  );
}
