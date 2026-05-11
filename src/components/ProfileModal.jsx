import React, { useState } from 'react';
import {
  X, History, Package, LogOut, User, CreditCard, Mail, Phone,
  Lock, Plus, Trash2, AlertCircle, Check, KeyRound,
} from 'lucide-react';
import {
  changePassword,
  addContact,
  addCard,
  deleteCard,
} from '../utils/userStore.js';
import {
  formatPhone,
  isValidPhone,
  isValidEmail,
  cleanPhone,
  formatCardNumber,
  formatCardExpiry,
  formatCardCVC,
  isValidCardNumber,
  isValidCardExpiry,
  maskCardNumber,
  getCardBrand,
} from '../utils/format.js';

export function ProfileModal({ user, onClose, onLogout, onUserUpdated }) {
  const [tab, setTab] = useState('orders'); // orders | profile | password | cards

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden relative shadow-2xl animate-slide-up flex flex-col">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 w-9 h-9 rounded-lg hover:bg-white/20 flex items-center justify-center z-10 text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Шапка профиля */}
        <div className="bg-gradient-to-br from-rzd-red to-rzd-red-darker text-white p-5">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-2xl font-bold flex-shrink-0">
              {user.name[0].toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="text-display text-2xl font-bold truncate">{user.name}</div>
              <div className="text-sm text-white/80 truncate">
                {user.email && <span>{user.email}</span>}
                {user.email && user.phone && <span> · </span>}
                {user.phone && <span>{formatPhone(user.phone)}</span>}
              </div>
            </div>
          </div>
        </div>

        {/* Табы */}
        <div className="border-b border-neutral-200 flex overflow-x-auto scrollbar-hide">
          {[
            { id: 'orders', label: 'Заказы', icon: History },
            { id: 'profile', label: 'Профиль', icon: User },
            { id: 'password', label: 'Пароль', icon: KeyRound },
            { id: 'cards', label: 'Карты', icon: CreditCard },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex-shrink-0 px-4 py-3 text-sm font-bold flex items-center gap-1.5 border-b-2 transition ${
                  tab === t.id
                    ? 'border-rzd-red text-rzd-red'
                    : 'border-transparent text-neutral-500 hover:text-neutral-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Контент */}
        <div className="p-5 overflow-y-auto flex-1 min-h-[280px]">
          {tab === 'orders' && <OrdersTab user={user} />}
          {tab === 'profile' && <ProfileTab user={user} onUserUpdated={onUserUpdated} />}
          {tab === 'password' && <PasswordTab onUserUpdated={onUserUpdated} />}
          {tab === 'cards' && <CardsTab user={user} onUserUpdated={onUserUpdated} />}
        </div>

        <div className="border-t border-neutral-200 p-4">
          <button
            onClick={onLogout}
            className="w-full h-11 border-2 border-neutral-200 hover:border-rzd-red hover:text-rzd-red rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition"
          >
            <LogOut className="w-4 h-4" />
            Выйти
          </button>
        </div>
      </div>
    </div>
  );
}

// ===== ТАБ: Заказы =====
function OrdersTab({ user }) {
  const orders = user.orders || [];
  if (orders.length === 0) {
    return (
      <div className="text-center py-10 text-neutral-500">
        <Package className="w-10 h-10 mx-auto mb-2 text-neutral-300" />
        <p className="text-sm font-semibold">Пока нет заказов</p>
        <p className="text-xs text-neutral-400 mt-1">Здесь появится история ваших покупок</p>
      </div>
    );
  }
  return (
    <div className="space-y-2">
      {orders
        .slice()
        .reverse()
        .map((o) => (
          <div key={o.id} className="bg-neutral-50 rounded-lg p-3 border border-neutral-100">
            <div className="flex items-start justify-between gap-3 mb-1">
              <div className="min-w-0">
                <div className="font-bold text-sm truncate">{o.id}</div>
                <div className="text-xs text-neutral-500">
                  {new Date(o.date).toLocaleString('ru-RU')}
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="font-bold">{o.total} ₽</div>
                <div className="text-xs text-emerald-600 font-bold">Доставлено</div>
              </div>
            </div>
            <div className="text-xs text-neutral-600">
              Поезд {o.train} · {o.station} · {o.items.length} позиций
            </div>
          </div>
        ))}
    </div>
  );
}

// ===== ТАБ: Профиль (привязка второго контакта) =====
function ProfileTab({ user, onUserUpdated }) {
  const [emailInput, setEmailInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleAddEmail = async () => {
    setError('');
    setSuccess('');
    if (!isValidEmail(emailInput)) {
      setError('Введите корректный email');
      return;
    }
    const result = await addContact({ contactType: 'email', value: emailInput.trim() });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setSuccess('Email привязан к аккаунту');
    setEmailInput('');
    onUserUpdated();
  };

  const handleAddPhone = async () => {
    setError('');
    setSuccess('');
    if (!isValidPhone(phoneInput)) {
      setError('Введите корректный телефон');
      return;
    }
    const result = await addContact({ contactType: 'phone', value: cleanPhone(phoneInput) });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setSuccess('Телефон привязан к аккаунту');
    setPhoneInput('');
    onUserUpdated();
  };

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-sm font-bold mb-3 flex items-center gap-2">
          <User className="w-4 h-4 text-rzd-red" />
          Контактные данные
        </h3>

        {/* Email */}
        <div className="bg-neutral-50 rounded-lg p-3 mb-2">
          <div className="flex items-center gap-2 mb-1">
            <Mail className="w-4 h-4 text-neutral-500" />
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">Email</span>
            {user.primaryContact === 'email' && (
              <span className="text-[10px] bg-rzd-red/10 text-rzd-red font-bold px-1.5 rounded uppercase">основной</span>
            )}
          </div>
          {user.email ? (
            <div className="font-semibold text-sm">{user.email}</div>
          ) : (
            <div className="flex gap-2">
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="example@mail.ru"
                className="flex-1 h-10 px-3 rounded-lg border-2 border-neutral-200 focus:border-rzd-red transition text-sm font-semibold"
              />
              <button
                onClick={handleAddEmail}
                className="h-10 px-3 bg-rzd-red hover:bg-rzd-red-dark text-white rounded-lg font-bold text-sm flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> Привязать
              </button>
            </div>
          )}
        </div>

        {/* Phone */}
        <div className="bg-neutral-50 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <Phone className="w-4 h-4 text-neutral-500" />
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">Телефон</span>
            {user.primaryContact === 'phone' && (
              <span className="text-[10px] bg-rzd-red/10 text-rzd-red font-bold px-1.5 rounded uppercase">основной</span>
            )}
          </div>
          {user.phone ? (
            <div className="font-semibold text-sm">{formatPhone(user.phone)}</div>
          ) : (
            <div className="flex gap-2">
              <input
                type="tel"
                value={phoneInput}
                onChange={(e) => setPhoneInput(formatPhone(e.target.value))}
                placeholder="+7 (___) ___-__-__"
                inputMode="numeric"
                className="flex-1 h-10 px-3 rounded-lg border-2 border-neutral-200 focus:border-rzd-red transition text-sm font-semibold"
              />
              <button
                onClick={handleAddPhone}
                className="h-10 px-3 bg-rzd-red hover:bg-rzd-red-dark text-white rounded-lg font-bold text-sm flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> Привязать
              </button>
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-2.5 text-xs text-red-700 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" /> <span>{error}</span>
        </div>
      )}
      {success && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-2.5 text-xs text-emerald-700 flex items-start gap-2">
          <Check className="w-4 h-4 flex-shrink-0 mt-0.5" /> <span>{success}</span>
        </div>
      )}
    </div>
  );
}

// ===== ТАБ: Пароль =====
function PasswordTab({ onUserUpdated }) {
  const [oldPwd, setOldPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = async () => {
    setError('');
    setSuccess('');
    if (newPwd !== confirmPwd) {
      setError('Новые пароли не совпадают');
      return;
    }
    const result = await changePassword({ oldPassword: oldPwd, newPassword: newPwd });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setSuccess('Пароль успешно изменён');
    setOldPwd('');
    setNewPwd('');
    setConfirmPwd('');
    onUserUpdated();
  };

  return (
    <div className="space-y-3 max-w-sm">
      <h3 className="text-sm font-bold mb-2 flex items-center gap-2">
        <Lock className="w-4 h-4 text-rzd-red" />
        Изменение пароля
      </h3>

      <div>
        <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1 block">
          Старый пароль
        </label>
        <input
          type="password"
          value={oldPwd}
          onChange={(e) => setOldPwd(e.target.value)}
          className="w-full h-10 px-3 rounded-lg border-2 border-neutral-200 focus:border-rzd-red transition text-sm font-semibold"
        />
      </div>
      <div>
        <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1 block">
          Новый пароль
        </label>
        <input
          type="password"
          value={newPwd}
          onChange={(e) => setNewPwd(e.target.value)}
          className="w-full h-10 px-3 rounded-lg border-2 border-neutral-200 focus:border-rzd-red transition text-sm font-semibold"
        />
      </div>
      <div>
        <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1 block">
          Повторите новый пароль
        </label>
        <input
          type="password"
          value={confirmPwd}
          onChange={(e) => setConfirmPwd(e.target.value)}
          className="w-full h-10 px-3 rounded-lg border-2 border-neutral-200 focus:border-rzd-red transition text-sm font-semibold"
        />
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-2.5 text-xs text-red-700 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" /> <span>{error}</span>
        </div>
      )}
      {success && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-2.5 text-xs text-emerald-700 flex items-start gap-2">
          <Check className="w-4 h-4 flex-shrink-0 mt-0.5" /> <span>{success}</span>
        </div>
      )}

      <button
        onClick={handleChange}
        disabled={!oldPwd || !newPwd || !confirmPwd}
        className="w-full h-11 bg-rzd-red hover:bg-rzd-red-dark disabled:bg-neutral-300 text-white rounded-lg font-bold uppercase text-sm tracking-wider transition"
      >
        Изменить пароль
      </button>
    </div>
  );
}

// ===== ТАБ: Карты =====
function CardsTab({ user, onUserUpdated }) {
  const cards = user.cards || [];
  const [adding, setAdding] = useState(false);
  const [number, setNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [label, setLabel] = useState('');
  const [error, setError] = useState('');

  const handleAdd = async () => {
    setError('');
    if (!isValidCardNumber(number)) {
      setError('Введите корректный номер карты (16 цифр)');
      return;
    }
    if (!isValidCardExpiry(expiry)) {
      setError('Введите корректный срок (MM/YY)');
      return;
    }
    if (cvc.length !== 3) {
      setError('Введите CVC/CVV (3 цифры)');
      return;
    }
    await addCard({
      number,
      expiry,
      cvc,
      label: label.trim() || `${getCardBrand(number)} •••${number.replace(/\s/g, '').slice(-4)}`,
    });
    setNumber('');
    setExpiry('');
    setCvc('');
    setLabel('');
    setAdding(false);
    onUserUpdated();
  };

  const handleDelete = async (cardId) => {
    await deleteCard(cardId);
    onUserUpdated();
  };

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-bold flex items-center gap-2">
        <CreditCard className="w-4 h-4 text-rzd-red" />
        Сохранённые карты
      </h3>

      {cards.length === 0 && !adding && (
        <div className="text-center py-6 text-neutral-500">
          <CreditCard className="w-10 h-10 mx-auto mb-2 text-neutral-300" />
          <p className="text-sm font-semibold">Карт пока нет</p>
          <p className="text-xs text-neutral-400 mt-1">Добавьте карту для быстрой оплаты</p>
        </div>
      )}

      {cards.map((c) => (
        <div key={c.id} className="bg-neutral-50 rounded-lg p-3 flex items-center gap-3 border border-neutral-100">
          <div className="w-10 h-10 rounded bg-white border border-neutral-200 flex items-center justify-center flex-shrink-0">
            <CreditCard className="w-5 h-5 text-neutral-500" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-bold text-sm">{c.label}</div>
            <div className="text-xs text-neutral-500 font-mono">{maskCardNumber(c.number)} · {c.expiry}</div>
          </div>
          <button
            onClick={() => handleDelete(c.id)}
            className="w-8 h-8 rounded-lg hover:bg-red-50 hover:text-rzd-red flex items-center justify-center text-neutral-400 transition"
            title="Удалить"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ))}

      {adding ? (
        <div className="bg-neutral-50 rounded-lg p-3 space-y-2">
          <div>
            <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1 block">
              Номер карты
            </label>
            <input
              value={number}
              onChange={(e) => setNumber(formatCardNumber(e.target.value))}
              inputMode="numeric"
              placeholder="0000 0000 0000 0000"
              className="w-full h-10 px-3 rounded-lg border-2 border-neutral-200 focus:border-rzd-red transition text-sm font-semibold font-mono"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1 block">
                Срок
              </label>
              <input
                value={expiry}
                onChange={(e) => setExpiry(formatCardExpiry(e.target.value))}
                inputMode="numeric"
                placeholder="MM/YY"
                className="w-full h-10 px-3 rounded-lg border-2 border-neutral-200 focus:border-rzd-red transition text-sm font-semibold font-mono"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1 block">
                CVC/CVV
              </label>
              <input
                value={cvc}
                onChange={(e) => setCvc(formatCardCVC(e.target.value))}
                inputMode="numeric"
                type="password"
                placeholder="•••"
                className="w-full h-10 px-3 rounded-lg border-2 border-neutral-200 focus:border-rzd-red transition text-sm font-semibold font-mono"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1 block">
              Название (необязательно)
            </label>
            <input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="Например, Сбер зарплатная"
              className="w-full h-10 px-3 rounded-lg border-2 border-neutral-200 focus:border-rzd-red transition text-sm font-semibold"
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-2 text-xs text-red-700 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" /> <span>{error}</span>
            </div>
          )}

          <div className="flex gap-2 pt-1">
            <button
              onClick={handleAdd}
              className="flex-1 h-10 bg-rzd-red hover:bg-rzd-red-dark text-white rounded-lg font-bold text-sm transition"
            >
              Добавить
            </button>
            <button
              onClick={() => {
                setAdding(false);
                setError('');
              }}
              className="h-10 px-4 border-2 border-neutral-200 hover:border-neutral-400 rounded-lg font-bold text-sm transition"
            >
              Отмена
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setAdding(true)}
          className="w-full h-11 border-2 border-dashed border-neutral-300 hover:border-rzd-red hover:text-rzd-red rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition"
        >
          <Plus className="w-4 h-4" />
          Добавить карту
        </button>
      )}

      <div className="text-[11px] text-neutral-400 mt-2">
        Данные карт хранятся локально в вашем браузере (это эмуляция).
      </div>
    </div>
  );
}
