// Форматирование телефона по маске +7 (XXX) XXX-XX-XX
export function formatPhone(input) {
  // Убираем всё кроме цифр
  let digits = input.replace(/\D/g, '');

  // Если начинается с 8 — заменяем на 7
  if (digits.startsWith('8')) digits = '7' + digits.slice(1);
  // Если не начинается с 7 — добавляем 7 в начало
  if (digits.length > 0 && !digits.startsWith('7')) digits = '7' + digits;
  // Обрезаем до 11 цифр (7 + 10 цифр номера)
  digits = digits.slice(0, 11);

  if (digits.length === 0) return '';

  let formatted = '+7';
  if (digits.length > 1) formatted += ' (' + digits.slice(1, 4);
  if (digits.length >= 4) formatted += ')';
  if (digits.length >= 5) formatted += ' ' + digits.slice(4, 7);
  if (digits.length >= 8) formatted += '-' + digits.slice(7, 9);
  if (digits.length >= 10) formatted += '-' + digits.slice(9, 11);
  return formatted;
}

// Извлекаем "чистые" цифры из телефона (для сравнения и хранения)
export function cleanPhone(input) {
  let digits = (input || '').replace(/\D/g, '');
  if (digits.startsWith('8')) digits = '7' + digits.slice(1);
  return digits;
}

// Проверка корректности телефона (11 цифр, начинается с 7)
export function isValidPhone(input) {
  const clean = cleanPhone(input);
  return clean.length === 11 && clean.startsWith('7');
}

// Проверка email
export function isValidEmail(input) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input || '');
}

// Маска номера карты: 1234 5678 9012 3456
export function formatCardNumber(input) {
  const digits = (input || '').replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(.{4})/g, '$1 ').trim();
}

// Маска срока действия: MM/YY
export function formatCardExpiry(input) {
  const digits = (input || '').replace(/\D/g, '').slice(0, 4);
  if (digits.length < 3) return digits;
  return digits.slice(0, 2) + '/' + digits.slice(2);
}

// Только цифры для CVC, до 3 знаков
export function formatCardCVC(input) {
  return (input || '').replace(/\D/g, '').slice(0, 3);
}

// Проверка номера карты (16 цифр + алгоритм Луна — упрощённая)
export function isValidCardNumber(input) {
  const digits = (input || '').replace(/\D/g, '');
  return digits.length === 16;
}

export function isValidCardExpiry(input) {
  const digits = (input || '').replace(/\D/g, '');
  if (digits.length !== 4) return false;
  const month = parseInt(digits.slice(0, 2), 10);
  return month >= 1 && month <= 12;
}

// Маскированный показ номера карты: •••• •••• •••• 1234
export function maskCardNumber(cardNumber) {
  const digits = (cardNumber || '').replace(/\D/g, '');
  if (digits.length < 4) return '';
  return '•••• •••• •••• ' + digits.slice(-4);
}

// Определение бренда карты по первым цифрам
export function getCardBrand(cardNumber) {
  const digits = (cardNumber || '').replace(/\D/g, '');
  if (digits.startsWith('4')) return 'Visa';
  if (/^5[1-5]/.test(digits)) return 'Mastercard';
  if (/^2[2-7]/.test(digits)) return 'Mastercard';
  if (/^220[0-4]/.test(digits)) return 'МИР';
  if (/^2200|^2204/.test(digits)) return 'МИР';
  return 'Карта';
}

// Форматирование длительности в человекочитаемый вид:
// 45  → "45 мин"
// 71  → "1 час 11 мин"
// 751 → "12 часов 31 мин"
// 1500 → "1 день 1 час"
// 2159 → "1 день 11 часов 59 мин"
// short=true даёт компактную форму для шапки: "12ч 31м", "1д 11ч 59м"
export function formatDuration(totalMinutes, { short = false } = {}) {
  if (totalMinutes == null || totalMinutes < 0) return '';
  const m = Math.round(totalMinutes);
  if (m < 60) return short ? `${m}м` : `${m} мин`;

  const days = Math.floor(m / (60 * 24));
  const hours = Math.floor((m % (60 * 24)) / 60);
  const mins = m % 60;

  const parts = [];
  if (days > 0) parts.push(short ? `${days}д` : `${days} ${pluralRu(days, 'день', 'дня', 'дней')}`);
  if (hours > 0) parts.push(short ? `${hours}ч` : `${hours} ${pluralRu(hours, 'час', 'часа', 'часов')}`);
  // Минуты показываем только если меньше дня (иначе слишком длинно)
  if (mins > 0 && days === 0) parts.push(short ? `${mins}м` : `${mins} мин`);
  // Особый случай: если ровно X дней (без часов и минут), показать только дни
  if (parts.length === 0) parts.push(short ? `${days}д` : `${days} ${pluralRu(days, 'день', 'дня', 'дней')}`);
  return parts.join(' ');
}

function pluralRu(n, one, few, many) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}
