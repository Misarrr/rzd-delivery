// Хранилище пользователей через Supabase (облачная PostgreSQL).
// Сессия (текущий userId) по-прежнему хранится в localStorage —
// это нормально, так как это просто "кто сейчас залогинен на этом устройстве".
//
// Таблицы в Supabase:
//   users    — id, name, email, phone, primary_contact, password
//   contacts — contact_key, user_id  (алиасы: email/phone → userId)
//   cards    — id, user_id, number, expiry, cvc, label
//   orders   — id, user_id, total, station, train, items_count, created_at

import { supabase } from './supabase.js';

const SESSION_KEY = 'rzd_session_v3';

function normalizeContact(value) {
  if (!value) return '';
  const str = String(value).trim();
  if (str.includes('@')) return str.toLowerCase();
  let digits = str.replace(/\D/g, '');
  if (digits.startsWith('8')) digits = '7' + digits.slice(1);
  return digits;
}

function getSessionUserId() {
  try { return localStorage.getItem(SESSION_KEY); } catch { return null; }
}

function setSessionUserId(id) {
  try { localStorage.setItem(SESSION_KEY, id); } catch {}
}

function clearSession() {
  try { localStorage.removeItem(SESSION_KEY); } catch {}
}

// === РЕГИСТРАЦИЯ ===
export async function registerUser({ name, login, password, contactType }) {
  if (!name || name.length < 1) return { ok: false, error: 'Введите имя' };
  if (!login) return { ok: false, error: 'Введите email или телефон' };
  if (!password || password.length < 4)
    return { ok: false, error: 'Пароль должен быть не короче 4 символов' };

  const key = normalizeContact(login);

  // Проверяем что контакт не занят
  const { data: existing } = await supabase
    .from('contacts')
    .select('user_id')
    .eq('contact_key', key)
    .single();

  if (existing) {
    return {
      ok: false,
      error: contactType === 'email'
        ? 'Пользователь с таким email уже зарегистрирован'
        : 'Пользователь с таким номером уже зарегистрирован',
    };
  }

  const userId = 'u_' + Date.now() + '_' + Math.floor(Math.random() * 9999);
  const user = {
    id: userId,
    name,
    email: contactType === 'email' ? login.trim() : '',
    phone: contactType === 'phone' ? key : '',
    primary_contact: contactType,
    password, // В реальном проекте нужно хешировать, здесь концепт
  };

  // Создаём пользователя
  const { error: userErr } = await supabase.from('users').insert(user);
  if (userErr) return { ok: false, error: 'Ошибка сервера: ' + userErr.message };

  // Создаём алиас контакта
  await supabase.from('contacts').insert({ contact_key: key, user_id: userId });

  setSessionUserId(userId);
  return { ok: true, user: { ...user, cards: [], orders: [] } };
}

// === ВХОД ===
export async function loginUser({ login, password }) {
  if (!login || !password) return { ok: false, error: 'Введите логин и пароль' };

  const key = normalizeContact(login);

  // Ищем userId по контакту
  const { data: contact } = await supabase
    .from('contacts')
    .select('user_id')
    .eq('contact_key', key)
    .single();

  if (!contact) return { ok: false, error: 'Пользователь не найден. Зарегистрируйтесь.' };

  // Получаем пользователя
  const { data: user } = await supabase
    .from('users')
    .select('*')
    .eq('id', contact.user_id)
    .single();

  if (!user) return { ok: false, error: 'Пользователь не найден' };
  if (user.password !== password) return { ok: false, error: 'Неверный пароль' };

  setSessionUserId(user.id);

  // Загружаем карты и заказы
  const fullUser = await loadFullUser(user);
  return { ok: true, user: fullUser };
}

// Загружаем карты и заказы пользователя
async function loadFullUser(user) {
  const [{ data: cards }, { data: orders }] = await Promise.all([
    supabase.from('cards').select('*').eq('user_id', user.id),
    supabase.from('orders').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
  ]);
  return {
    ...user,
    cards: cards || [],
    orders: (orders || []).map(o => ({
      id: o.id,
      total: o.total,
      date: o.created_at,
      station: o.station,
      train: o.train,
      items: Array(o.items_count).fill({}), // для отображения количества
    })),
  };
}

// === ПОЛУЧИТЬ ТЕКУЩЕГО ПОЛЬЗОВАТЕЛЯ ===
export async function getCurrentUser() {
  const userId = getSessionUserId();
  if (!userId) return null;

  const { data: user } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single();

  if (!user) { clearSession(); return null; }
  return await loadFullUser(user);
}

// === ВЫХОД ===
export function logoutUser() {
  clearSession();
}

// === СМЕНА ПАРОЛЯ ===
export async function changePassword({ oldPassword, newPassword }) {
  if (!newPassword || newPassword.length < 4)
    return { ok: false, error: 'Новый пароль должен быть не короче 4 символов' };

  const userId = getSessionUserId();
  if (!userId) return { ok: false, error: 'Войдите в аккаунт' };

  const { data: user } = await supabase
    .from('users').select('password').eq('id', userId).single();

  if (!user) return { ok: false, error: 'Пользователь не найден' };
  if (user.password !== oldPassword) return { ok: false, error: 'Старый пароль введён неверно' };

  await supabase.from('users').update({ password: newPassword }).eq('id', userId);
  return { ok: true };
}

// === ПРИВЯЗКА ВТОРОГО КОНТАКТА ===
export async function addContact({ contactType, value }) {
  if (!value) return { ok: false, error: 'Укажите значение' };

  const userId = getSessionUserId();
  if (!userId) return { ok: false, error: 'Войдите в аккаунт' };

  const key = normalizeContact(value);

  // Проверяем что контакт не занят другим пользователем
  const { data: existing } = await supabase
    .from('contacts').select('user_id').eq('contact_key', key).single();

  if (existing && existing.user_id !== userId)
    return { ok: false, error: 'Этот контакт уже привязан к другому аккаунту' };

  // Добавляем алиас
  await supabase.from('contacts').upsert({ contact_key: key, user_id: userId });

  // Обновляем профиль
  const storedValue = contactType === 'email' ? value.trim() : key;
  await supabase.from('users').update({ [contactType]: storedValue }).eq('id', userId);

  return { ok: true };
}

// === КАРТЫ ===
export async function addCard({ number, expiry, cvc, label }) {
  const cleaned = (number || '').replace(/\D/g, '');
  if (cleaned.length !== 16) return { ok: false, error: 'Неверный номер карты' };

  const userId = getSessionUserId();
  if (!userId) return { ok: false, error: 'Войдите в аккаунт' };

  const newCard = {
    id: 'c_' + Date.now(),
    user_id: userId,
    number: cleaned,
    expiry,
    cvc,
    label: label || 'Карта',
  };

  await supabase.from('cards').insert(newCard);
  return { ok: true };
}

export async function deleteCard(cardId) {
  await supabase.from('cards').delete().eq('id', cardId);
  return { ok: true };
}

// === ЗАКАЗЫ ===
export async function addOrder(order) {
  const userId = getSessionUserId();
  if (!userId) return null;

  await supabase.from('orders').insert({
    id: order.id,
    user_id: userId,
    total: order.total,
    station: order.station,
    train: order.train,
    items_count: order.items ? order.items.length : 0,
  });
}
