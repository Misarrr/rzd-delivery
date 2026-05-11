import { CITIES } from './cities.js';
import { getRouteStops, CITY_COORDS } from './routes.js';

const TRAIN_NAMES = [
  'Сапсан', 'Ласточка', 'Стриж', 'Аллегро', 'Премиум',
  'Экспресс', 'Россия', 'Енисей', 'Байкал', 'Урал',
  'Невский', 'Двина', 'Кама', 'Алтай', 'Янтарь',
];

const TRAIN_LETTERS = ['А', 'В', 'С', 'Е', 'Ж', 'М', 'Н', 'Я'];

function seededRandom(seed) {
  let s = 0;
  for (let i = 0; i < seed.length; i++) s = (s * 31 + seed.charCodeAt(i)) % 2147483647;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

// Грубое расстояние км (для оценки длительности)
function distKm(a, b) {
  const [aLat, aLon] = CITY_COORDS[a] || [0, 0];
  const [bLat, bLon] = CITY_COORDS[b] || [0, 0];
  const dLat = aLat - bLat;
  const dLon = aLon - bLon;
  return Math.sqrt(dLat * dLat * 111 * 111 + dLon * dLon * 65 * 65);
}

// Вычисляем длительность поездки в часах исходя из расстояния
// Средняя скорость пассажирского поезда — 60 км/ч с учётом стоянок.
function baseDurationHours(from, to) {
  const km = distKm(from, to);
  return Math.max(3, Math.round(km / 60));
}

export function generateTrains(from, to, date) {
  const rand = seededRandom(`${from}-${to}-${date}`);
  const count = 4 + Math.floor(rand() * 4); // 4-7 поездов
  const trains = [];

  // Все поезда на этом маршруте используют ОДИН набор остановок
  // (потому что это один и тот же физический маршрут)
  const sharedStops = getRouteStops(from, to);
  const baseDur = baseDurationHours(from, to);

  for (let i = 0; i < count; i++) {
    const num = String(1 + Math.floor(rand() * 799)).padStart(3, '0');
    const letter = TRAIN_LETTERS[Math.floor(rand() * TRAIN_LETTERS.length)];
    const hours = Math.floor(rand() * 24);
    const mins = Math.floor(rand() * 12) * 5;
    const dur = Math.max(3, Math.round(baseDur * (0.9 + rand() * 0.25)));
    const wagons = 8 + Math.floor(rand() * 12);
    const name = TRAIN_NAMES[Math.floor(rand() * TRAIN_NAMES.length)];
    const arrivalH = (hours + dur) % 24;
    const arrivalM = (mins + 15) % 60;

    // Вычисляем сколько минут от СЕЙЧАС до момента отправления поезда
    const now = new Date();
    const departureDate = new Date(`${date}T${String(hours).padStart(2,'0')}:${String(mins).padStart(2,'0')}:00`);
    const minutesUntilDeparture = Math.round((departureDate - now) / 60000);

    trains.push({
      id: `train-${from}-${to}-${i}`,
      number: `${num}${letter}`,
      name,
      departure: `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`,
      arrival: `${String(arrivalH).padStart(2, '0')}:${String(arrivalM).padStart(2, '0')}`,
      duration: `${dur} ч`,
      wagons,
      from,
      to,
      stops: buildStopsWithTimings(sharedStops, dur, rand, minutesUntilDeparture),
    });
  }

  return trains.sort((a, b) => a.departure.localeCompare(b.departure));
}

// Превращаем массив городов в массив остановок с временами:
// arrivalIn — через сколько минут от ТЕКУЩЕГО МОМЕНТА поезд прибудет на эту станцию
// stopDuration — стоянка в минутах
//
// minutesUntilDeparture — сколько минут от сейчас до отправления поезда.
// Если поезд уже едет (прошлая дата) — отрицательное число.
// arrivalIn = minutesUntilDeparture + (доля маршрута × полная длительность)
function buildStopsWithTimings(citiesList, totalDurationHours, rand, minutesUntilDeparture = 0) {
  if (citiesList.length === 0) return [];
  const totalMin = totalDurationHours * 60;
  return citiesList.map((city, idx) => {
    const fraction = (idx + 1) / (citiesList.length + 1);
    // Время в пути от отправления до этой станции
    const minutesFromDeparture = Math.round(fraction * totalMin);
    // Полное время от сейчас: до отправления + время в пути до станции
    const arrivalIn = minutesUntilDeparture + minutesFromDeparture;
    const stopOptions = [5, 10, 15, 20, 25, 30, 45, 60];
    const stopDuration = stopOptions[Math.floor(rand() * stopOptions.length)];
    return { city, stopDuration, arrivalIn };
  });
}

// === ПОИСК ПОЕЗДА ПО НОМЕРУ ===
//
// Так как у нас нет реальной БД поездов, мы делаем "псевдо-поиск":
// если пользователь вводит номер вида "001A" или "123E", мы:
// 1. Случайно (детерминированно по номеру) выбираем from/to из списка городов
// 2. Генерируем подходящий маршрут
// 3. Возвращаем один поезд именно с этим номером
//
// Если номер невалидный — возвращаем null.
export function findTrainByNumber(numberInput, date) {
  const cleaned = String(numberInput || '').trim().toUpperCase();
  // Формат номера РЖД: 1-3 цифры + 1 буква (например "001A", "123E", "78М")
  if (!/^\d{1,3}[А-ЯA-Z]$/i.test(cleaned)) return null;

  const rand = seededRandom(`bynumber-${cleaned}`);
  const fromIdx = Math.floor(rand() * CITIES.length);
  let toIdx = Math.floor(rand() * CITIES.length);
  if (toIdx === fromIdx) toIdx = (toIdx + 1) % CITIES.length;

  const from = CITIES[fromIdx];
  const to = CITIES[toIdx];

  const stops = getRouteStops(from, to);
  const baseDur = baseDurationHours(from, to);
  const dur = Math.max(3, Math.round(baseDur * (0.9 + rand() * 0.25)));
  const hours = Math.floor(rand() * 24);
  const mins = Math.floor(rand() * 12) * 5;
  const wagons = 8 + Math.floor(rand() * 12);
  const name = TRAIN_NAMES[Math.floor(rand() * TRAIN_NAMES.length)];

  return {
    id: `train-bynumber-${cleaned}`,
    number: cleaned,
    name,
    departure: `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`,
    arrival: `${String((hours + dur) % 24).padStart(2, '0')}:${String((mins + 15) % 60).padStart(2, '0')}`,
    duration: `${dur} ч`,
    wagons,
    from, to,
    stops: buildStopsWithTimings(stops, dur, rand),
  };
}
