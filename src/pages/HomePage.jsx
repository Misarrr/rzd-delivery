import React, { useState } from 'react';
import { Search, MapPin, Calendar, Zap, Truck, Clock, Package, Info, Hash, AlertCircle } from 'lucide-react';
import { CITIES } from '../data/cities.js';
import { RailsDivider } from '../components/Decorations.jsx';

function CityDropdown({ value, onSelect, exclude }) {
  const filtered = CITIES.filter(
    (c) => c !== exclude && (!value || c.toLowerCase().includes(value.toLowerCase()))
  );
  return (
    <div className="absolute top-full left-0 right-0 mt-1 bg-white border-2 border-neutral-200 rounded-lg shadow-xl max-h-72 overflow-auto z-30">
      {filtered.length === 0 ? (
        <div className="p-4 text-sm text-neutral-500 text-center">Город не найден</div>
      ) : (
        filtered.map((c) => (
          <button
            key={c}
            onMouseDown={() => onSelect(c)}
            className="w-full text-left px-4 py-2.5 hover:bg-rzd-red/5 hover:text-rzd-red transition text-sm font-semibold border-b border-neutral-100 last:border-0 flex items-center gap-2"
          >
            <MapPin className="w-3.5 h-3.5 text-neutral-400" />
            {c}
          </button>
        ))
      )}
    </div>
  );
}

// Реалистичный поезд: 4 вагона + локомотив (голова справа, едет вправо)
function RealisticTrain() {
  return (
    <svg width="380" height="80" viewBox="0 0 380 80" className="text-white/25">
      {/* Вагон 4 (самый задний) */}
      <g>
        <rect x="2" y="22" width="68" height="28" rx="2" fill="currentColor" />
        <rect x="8" y="28" width="9" height="11" fill="rgba(255,255,255,0.4)" rx="1" />
        <rect x="19" y="28" width="9" height="11" fill="rgba(255,255,255,0.4)" rx="1" />
        <rect x="30" y="28" width="9" height="11" fill="rgba(255,255,255,0.4)" rx="1" />
        <rect x="41" y="28" width="9" height="11" fill="rgba(255,255,255,0.4)" rx="1" />
        <rect x="52" y="28" width="9" height="11" fill="rgba(255,255,255,0.4)" rx="1" />
        <rect x="2" y="42" width="68" height="2" fill="rgba(255,255,255,0.3)" />
        <circle cx="16" cy="55" r="6" fill="#1a1a1a" />
        <circle cx="16" cy="55" r="3" fill="#444" />
        <circle cx="56" cy="55" r="6" fill="#1a1a1a" />
        <circle cx="56" cy="55" r="3" fill="#444" />
      </g>

      <rect x="70" y="40" width="6" height="3" fill="currentColor" />

      {/* Вагон 3 */}
      <g>
        <rect x="76" y="22" width="68" height="28" rx="2" fill="currentColor" />
        <rect x="82" y="28" width="9" height="11" fill="rgba(255,255,255,0.4)" rx="1" />
        <rect x="93" y="28" width="9" height="11" fill="rgba(255,255,255,0.4)" rx="1" />
        <rect x="104" y="28" width="9" height="11" fill="rgba(255,255,255,0.4)" rx="1" />
        <rect x="115" y="28" width="9" height="11" fill="rgba(255,255,255,0.4)" rx="1" />
        <rect x="126" y="28" width="9" height="11" fill="rgba(255,255,255,0.4)" rx="1" />
        <rect x="76" y="42" width="68" height="2" fill="rgba(255,255,255,0.3)" />
        <circle cx="90" cy="55" r="6" fill="#1a1a1a" />
        <circle cx="90" cy="55" r="3" fill="#444" />
        <circle cx="130" cy="55" r="6" fill="#1a1a1a" />
        <circle cx="130" cy="55" r="3" fill="#444" />
      </g>

      <rect x="144" y="40" width="6" height="3" fill="currentColor" />

      {/* Вагон 2 */}
      <g>
        <rect x="150" y="22" width="68" height="28" rx="2" fill="currentColor" />
        <rect x="156" y="28" width="9" height="11" fill="rgba(255,255,255,0.4)" rx="1" />
        <rect x="167" y="28" width="9" height="11" fill="rgba(255,255,255,0.4)" rx="1" />
        <rect x="178" y="28" width="9" height="11" fill="rgba(255,255,255,0.4)" rx="1" />
        <rect x="189" y="28" width="9" height="11" fill="rgba(255,255,255,0.4)" rx="1" />
        <rect x="200" y="28" width="9" height="11" fill="rgba(255,255,255,0.4)" rx="1" />
        <rect x="150" y="42" width="68" height="2" fill="rgba(255,255,255,0.3)" />
        <circle cx="164" cy="55" r="6" fill="#1a1a1a" />
        <circle cx="164" cy="55" r="3" fill="#444" />
        <circle cx="204" cy="55" r="6" fill="#1a1a1a" />
        <circle cx="204" cy="55" r="3" fill="#444" />
      </g>

      <rect x="218" y="40" width="6" height="3" fill="currentColor" />

      {/* Вагон 1 (передний) */}
      <g>
        <rect x="224" y="22" width="68" height="28" rx="2" fill="currentColor" />
        <rect x="230" y="28" width="9" height="11" fill="rgba(255,255,255,0.4)" rx="1" />
        <rect x="241" y="28" width="9" height="11" fill="rgba(255,255,255,0.4)" rx="1" />
        <rect x="252" y="28" width="9" height="11" fill="rgba(255,255,255,0.4)" rx="1" />
        <rect x="263" y="28" width="9" height="11" fill="rgba(255,255,255,0.4)" rx="1" />
        <rect x="274" y="28" width="9" height="11" fill="rgba(255,255,255,0.4)" rx="1" />
        <rect x="224" y="42" width="68" height="2" fill="rgba(255,255,255,0.3)" />
        <circle cx="238" cy="55" r="6" fill="#1a1a1a" />
        <circle cx="238" cy="55" r="3" fill="#444" />
        <circle cx="278" cy="55" r="6" fill="#1a1a1a" />
        <circle cx="278" cy="55" r="3" fill="#444" />
      </g>

      <rect x="292" y="40" width="6" height="3" fill="currentColor" />

      {/* Локомотив СПРАВА — наклонный фронт смотрит вправо */}
      <g>
        {/* Корпус с наклонным фронтом справа: левая стенка вертикальная, правая — наклонная */}
        <path d="M 298 22 L 360 22 L 370 32 L 370 50 L 298 50 Z" fill="currentColor" />
        {/* Окна кабины */}
        <rect x="328" y="26" width="14" height="10" fill="rgba(255,255,255,0.5)" rx="1" />
        <rect x="346" y="26" width="14" height="10" fill="rgba(255,255,255,0.5)" rx="1" />
        {/* Светящаяся фара справа спереди */}
        <circle cx="365" cy="40" r="3" fill="#FFD700" opacity="0.9" />
        {/* Полоса по борту */}
        <rect x="298" y="40" width="65" height="2" fill="rgba(255,255,255,0.3)" />
        {/* Колёса */}
        <circle cx="312" cy="55" r="6" fill="#1a1a1a" />
        <circle cx="312" cy="55" r="3" fill="#444" />
        <circle cx="350" cy="55" r="6" fill="#1a1a1a" />
        <circle cx="350" cy="55" r="3" fill="#444" />
      </g>
    </svg>
  );
}

export function HomePage({ from, setFrom, to, setTo, date, setDate, onSearch, onSearchByNumber }) {
  const [showFromList, setShowFromList] = useState(false);
  const [showToList, setShowToList] = useState(false);
  const [searchMode, setSearchMode] = useState('route'); // route | number
  const [trainNumber, setTrainNumber] = useState('');
  const [numberError, setNumberError] = useState('');

  const isValidRoute = from && to && date && from !== to;
  const isValidNumber = trainNumber.trim().length >= 2 && date;

  const handleNumberSearch = () => {
    setNumberError('');
    if (!date) {
      setNumberError('Укажите дату поездки');
      return;
    }
    const result = onSearchByNumber(trainNumber.trim());
    if (!result) {
      setNumberError('Поезд с таким номером не найден');
    }
  };

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-rzd-red via-rzd-red-dark to-rzd-red-darker text-white">
        {/* Статичные рельсы — проходят через всю ширину, СТРОГО ПОД колёсами поезда */}
        <div className="absolute bottom-[44px] left-0 right-0 pointer-events-none">
          <svg className="w-full" height="20" preserveAspectRatio="none" viewBox="0 0 1600 20">
            {/* Шпалы */}
            {[...Array(60)].map((_, i) => (
              <rect key={i} x={i * 28} y="3" width="6" height="14" fill="rgba(255,255,255,0.35)" />
            ))}
            {/* Две рельсы */}
            <line x1="0" y1="6" x2="1600" y2="6" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
            <line x1="0" y1="14" x2="1600" y2="14" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
          </svg>
        </div>

        {/* Бегущий поезд — на уровне рельсов */}
        <div className="absolute bottom-9 left-0 right-0 h-20 overflow-hidden pointer-events-none">
          <div className="animate-train-pass inline-block">
            <RealisticTrain />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20 relative z-10 pb-32 sm:pb-36">
          <div className="max-w-3xl animate-slide-up">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur px-3 py-1.5 rounded-full text-xs font-bold mb-5 uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5" /> Концепт-сервис · Эмуляция
            </div>
            <h1 className="text-display text-5xl sm:text-7xl md:text-8xl leading-[0.9] mb-5 font-bold">
              ДОСТАВИМ <br />
              <span className="inline-block bg-white text-rzd-red px-3 -ml-1 my-1">ПРЯМО</span> К ВАГОНУ
            </h1>
            <p className="text-lg sm:text-xl text-white/90 mb-2 max-w-xl">
              Забыли что-то важное в дорогу? Робот-ровер привезёт заказ к вашему вагону на ближайшей крупной станции
            </p>
          </div>
        </div>

        {/* Кривая снизу */}
        <svg
          className="absolute bottom-0 left-0 right-0 w-full"
          viewBox="0 0 1600 60"
          preserveAspectRatio="none"
          style={{ height: '40px' }}
        >
          <path d="M0,60 L0,30 Q400,0 800,20 T1600,30 L1600,60 Z" fill="rgb(250 250 249)" />
        </svg>
      </section>

      {/* FORM */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-6 sm:-mt-10 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl border border-neutral-200 p-5 sm:p-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-display text-2xl sm:text-3xl mb-4 flex items-center gap-2 font-bold">
            <Search className="w-6 h-6 text-rzd-red" /> Поиск поезда
          </h2>

          {/* Переключатель режимов поиска */}
          <div className="grid grid-cols-2 gap-2 bg-neutral-100 rounded-lg p-1 mb-5 max-w-md">
            <button
              type="button"
              onClick={() => setSearchMode('route')}
              className={`h-10 rounded flex items-center justify-center gap-1.5 text-sm font-bold transition ${
                searchMode === 'route' ? 'bg-white text-rzd-red shadow-sm' : 'text-neutral-500'
              }`}
            >
              <MapPin className="w-4 h-4" />
              По маршруту
            </button>
            <button
              type="button"
              onClick={() => setSearchMode('number')}
              className={`h-10 rounded flex items-center justify-center gap-1.5 text-sm font-bold transition ${
                searchMode === 'number' ? 'bg-white text-rzd-red shadow-sm' : 'text-neutral-500'
              }`}
            >
              <Hash className="w-4 h-4" />
              По номеру поезда
            </button>
          </div>

          {searchMode === 'route' ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-4 relative">
                <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1.5 block">Откуда</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-rzd-red" />
                  <input
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    onFocus={() => setShowFromList(true)}
                    onBlur={() => setTimeout(() => setShowFromList(false), 150)}
                    placeholder="Город отправления"
                    className="w-full h-12 pl-10 pr-3 rounded-lg border-2 border-neutral-200 hover:border-neutral-400 focus:border-rzd-red transition font-semibold"
                  />
                </div>
                {showFromList && (
                  <CityDropdown
                    value={from}
                    onSelect={(c) => { setFrom(c); setShowFromList(false); }}
                    exclude={to}
                  />
                )}
              </div>

              <div className="md:col-span-4 relative">
                <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1.5 block">Куда</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-rzd-red" />
                  <input
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    onFocus={() => setShowToList(true)}
                    onBlur={() => setTimeout(() => setShowToList(false), 150)}
                    placeholder="Город назначения"
                    className="w-full h-12 pl-10 pr-3 rounded-lg border-2 border-neutral-200 hover:border-neutral-400 focus:border-rzd-red transition font-semibold"
                  />
                </div>
                {showToList && (
                  <CityDropdown
                    value={to}
                    onSelect={(c) => { setTo(c); setShowToList(false); }}
                    exclude={from}
                  />
                )}
              </div>

              <div className="md:col-span-3">
                <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1.5 block">Дата отправления</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-rzd-red pointer-events-none" />
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full h-12 pl-10 pr-3 rounded-lg border-2 border-neutral-200 hover:border-neutral-400 focus:border-rzd-red transition font-semibold"
                  />
                </div>
              </div>

              <div className="md:col-span-1 flex items-end">
                <button
                  onClick={onSearch}
                  disabled={!isValidRoute}
                  className="w-full h-12 rounded-lg bg-rzd-red hover:bg-rzd-red-dark disabled:bg-neutral-300 disabled:cursor-not-allowed text-white flex items-center justify-center transition-all font-bold uppercase text-sm"
                >
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-7">
                <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1.5 block">
                  Номер поезда
                </label>
                <div className="relative">
                  <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-rzd-red" />
                  <input
                    value={trainNumber}
                    onChange={(e) => {
                      setTrainNumber(e.target.value.toUpperCase());
                      setNumberError('');
                    }}
                    placeholder="Например, 001А или 123Е"
                    className="w-full h-12 pl-10 pr-3 rounded-lg border-2 border-neutral-200 hover:border-neutral-400 focus:border-rzd-red transition font-semibold uppercase"
                  />
                </div>
              </div>

              <div className="md:col-span-4">
                <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1.5 block">Дата отправления</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-rzd-red pointer-events-none" />
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full h-12 pl-10 pr-3 rounded-lg border-2 border-neutral-200 hover:border-neutral-400 focus:border-rzd-red transition font-semibold"
                  />
                </div>
              </div>

              <div className="md:col-span-1 flex items-end">
                <button
                  onClick={handleNumberSearch}
                  disabled={!isValidNumber}
                  className="w-full h-12 rounded-lg bg-rzd-red hover:bg-rzd-red-dark disabled:bg-neutral-300 disabled:cursor-not-allowed text-white flex items-center justify-center transition-all font-bold uppercase text-sm"
                >
                  <Search className="w-5 h-5" />
                </button>
              </div>

              {numberError && (
                <div className="md:col-span-12 -mt-1">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-2.5 text-xs text-red-700 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{numberError}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {searchMode === 'route' && (!from || !to || !date) && (
            <div className="mt-4 text-xs text-neutral-500 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5" /> Заполните все поля поиска.
            </div>
          )}
          {searchMode === 'number' && (
            <div className="mt-4 text-xs text-neutral-500 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5" /> Введите номер поезда в формате "001А", "123Е" и т.п. (3 цифры + буква).
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 mb-12">
          {[
            { icon: Truck, title: 'Ровер на перрон', text: '19 крупнейших вокзалов России' },
            { icon: Clock, title: 'Не позже 30 минут до прибытия', text: 'Или 20 минут с приоритетной доставкой (+10%)' },
            { icon: Package, title: 'Всё необходимое', text: 'Продукты, аптека, гигиена и сувениры РЖД' },
          ].map((f, i) => (
            <div key={i} className="bg-white rounded-xl p-5 border border-neutral-200 animate-slide-up" style={{ animationDelay: `${0.2 + i * 0.08}s` }}>
              <div className="w-10 h-10 rounded-lg bg-rzd-red/10 text-rzd-red flex items-center justify-center mb-3">
                <f.icon className="w-5 h-5" />
              </div>
              <div className="font-bold mb-1">{f.title}</div>
              <div className="text-sm text-neutral-600">{f.text}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <h2 className="text-display text-3xl sm:text-5xl text-center mb-2 font-bold">КАК ЭТО РАБОТАЕТ</h2>
        <RailsDivider className="max-w-xl mx-auto mb-10" />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          {[
            { num: '01', title: 'Выберите поезд', text: 'Укажите маршрут, дату и номер вагона' },
            { num: '02', title: 'Соберите заказ', text: 'Каталог товаров на ближайшей станции с длинной остановкой' },
            { num: '03', title: 'Оплатите онлайн', text: 'Картой, СБП или при получении' },
            { num: '04', title: 'Заберите у вагона', text: 'Ровер привезёт заказ прямо к вашей платформе' },
          ].map((s, i) => (
            <div key={i} className="relative bg-white rounded-xl p-5 border border-neutral-200 animate-slide-up overflow-hidden" style={{ animationDelay: `${i * 0.08}s` }}>
              <div className="text-display text-6xl font-bold text-rzd-red/15 absolute top-2 right-3 leading-none">{s.num}</div>
              <div className="relative">
                <div className="text-xs font-bold text-rzd-red tracking-wider mb-1">ШАГ {s.num}</div>
                <div className="font-bold mb-1.5">{s.title}</div>
                <div className="text-sm text-neutral-600">{s.text}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
