import React from 'react';
import {
  CheckCircle2, Package, Truck, Zap, Unlock, Lock, Check, Loader2, Wallet,
} from 'lucide-react';
import { RoverLogo } from '../components/RoverLogo.jsx';

export const PROGRESS_STAGES = [
  { id: 0, title: 'Заказ получен', text: 'Платёж проходит обработку', icon: CheckCircle2 },
  { id: 1, title: 'Заказ принят', text: 'Передан в пункт выдачи на станции', icon: Package },
  { id: 2, title: 'Заказ собран', text: 'Сборщик упаковал ваш заказ', icon: Package },
  { id: 3, title: 'Передан роверу', text: 'Ровер выехал из подземного депо', icon: Truck },
  { id: 4, title: 'Ровер в пути', text: 'Едет к платформе по подземному маршруту', icon: Truck },
  { id: 5, title: 'Ровер подъезжает', text: 'Уже почти на платформе', icon: Zap },
  { id: 6, title: 'Ровер ожидает вас', text: 'Заберите заказ из ячейки', icon: Unlock },
];

// Сцена с движущимся ровером — v4
function RoverScene({ stage }) {
  const ROVER = 54;
  const PAD = ROVER / 2;
  // Позиции: стадии 0-2 стоит в депо, 3-5 едет, 6 у вагона
  const percents = [0, 0, 0, 22, 52, 82, 100];
  const pct = percents[Math.min(stage, 6)];
  const moving = stage >= 3 && stage < 6;
  const arrived = stage === 6;

  return (
    <div className="bg-neutral-900 rounded-2xl p-4 mb-5">
      <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-white/50 mb-2 px-1">
        <span>📦 Депо</span>
        <span>Вагон 🚃</span>
      </div>

      {/* Контейнер сцены — padding сверху чтобы надпись "На месте" не обрезалась */}
      <div className="relative bg-neutral-800 rounded-xl overflow-hidden" style={{ height: '96px' }}>
        {/* Фон */}
        <div className="absolute inset-0 opacity-10 flex">
          {[...Array(16)].map((_, i) => (
            <div key={i} className="flex-1 border-r border-white last:border-0" />
          ))}
        </div>

        {/* Лампочки */}
        <div className="absolute top-2 left-4 right-4 flex justify-between">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-amber-300" style={{
              opacity: moving ? 0.9 : 0.25,
              boxShadow: moving ? '0 0 6px 2px rgba(252,211,77,0.5)' : 'none',
              transition: 'opacity 1.2s, box-shadow 1.2s',
            }} />
          ))}
        </div>

        {/* Разметка дороги — замедленная, плавная */}
        <div className="absolute left-0 right-0" style={{
          bottom: '12px', height: '3px',
          backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.45) 0 14px, transparent 14px 28px)',
          backgroundSize: '28px 100%',
          animation: moving ? 'road-dash 1.2s linear infinite' : 'none',
        }} />

        {/* Зона движения ровера */}
        <div className="absolute" style={{ left: `${PAD}px`, right: `${PAD}px`, top: '16px', bottom: '8px' }}>
          <div className="relative h-full">
            <div style={{
              position: 'absolute',
              left: `${pct}%`,
              top: '50%',
              transform: 'translate(-50%, -50%)',
              // transition всегда включён — ровер плавно едет на всех стадиях включая 6
              transition: 'left 8s ease-in-out',
              filter: arrived ? 'drop-shadow(0 0 10px rgba(34,197,94,0.9))' : 'none',
            }}>
              <RoverLogo size={ROVER} variant="dark" />
              {/* Надпись СНИЗУ под ровером, чтобы не перекрывалась панелью */}
              {arrived && (
                <div style={{
                  position: 'absolute',
                  bottom: '-18px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: '#10b981',
                  color: '#fff',
                  fontSize: '9px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  whiteSpace: 'nowrap',
                }}>
                  На месте
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 h-1.5 bg-white/10 rounded overflow-hidden">
        <div className="h-full bg-gradient-to-r from-rzd-red via-amber-400 to-emerald-500 transition-all duration-700"
          style={{ width: `${((stage + 1) / 7) * 100}%` }} />
      </div>
      <div className="text-[10px] text-white/40 mt-1 text-center font-bold uppercase tracking-wider">
        Этап {Math.min(stage + 1, 7)} из 7
      </div>
    </div>
  );
}

// === Сцена «ячейка открыта» (без обратного отсчёта) ===
function CellOpenedScene({ orderItemsCount }) {
  return (
    <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl border-2 border-emerald-400 p-5 sm:p-7 animate-slide-up relative overflow-hidden">
      <div className="flex items-center gap-2 mb-4">
        <Unlock className="w-5 h-5 text-emerald-600" />
        <span className="text-sm font-bold uppercase tracking-wider text-emerald-700">
          Ячейка открыта
        </span>
      </div>

      <div className="bg-neutral-900 rounded-xl p-4 sm:p-5 relative">
        <div className="flex items-center gap-4 sm:gap-5">
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0">
            {/* Открытая ячейка с посылкой внутри (без дверцы — она уже сдвинулась) */}
            <div className="absolute inset-0 bg-neutral-800 rounded-lg border-2 border-neutral-600 overflow-hidden">
              <div className="absolute inset-2 rounded bg-gradient-to-br from-amber-200/30 to-amber-500/10 flex items-center justify-center">
                <Package
                  className="w-8 h-8 sm:w-10 sm:h-10 text-amber-300/80"
                  style={{ animation: 'fade-in 0.6s ease 0.2s backwards' }}
                />
              </div>
            </div>
          </div>

          <div className="flex-1 min-w-0 text-white">
            <div className="text-display text-2xl sm:text-3xl font-bold mb-1">ВАШ ЗАКАЗ</div>
            <div className="text-sm text-neutral-300 mb-2">
              {orderItemsCount} {pluralItems(orderItemsCount)} готовы к выдаче
            </div>
            <div className="text-xs text-amber-300 font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              Заберите заказ из ровера
            </div>
          </div>
        </div>
      </div>

      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1.5 h-1.5 bg-amber-400 rounded-full pointer-events-none"
          style={{
            top: `${20 + Math.random() * 60}%`,
            left: `${10 + Math.random() * 80}%`,
            animation: `sparkle 2s ${i * 0.3}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function pluralItems(n) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return 'позиция';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'позиции';
  return 'позиций';
}

// === Сцена ожидания оплаты при получении ===
function WaitingForPaymentScene() {
  return (
    <div className="mt-6 bg-amber-50 rounded-2xl border-2 border-amber-300 p-5 sm:p-6 animate-slide-up">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
          <Wallet className="w-6 h-6 text-amber-700" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-display text-xl font-bold text-amber-900 mb-0.5">
            ОЖИДАНИЕ ОПЛАТЫ
          </div>
          <div className="text-sm text-amber-800">
            Подтвердите оплату на терминале ровера
          </div>
        </div>
        <Loader2 className="w-6 h-6 text-amber-600 animate-spin flex-shrink-0" />
      </div>
    </div>
  );
}

export function ProgressPage({
  stage, cellNumber, cellCode, cellOpened, onOpenCell,
  wagon, train, station, orderNumber, itemsCount,
  paymentOnDelivery, paymentConfirmed,
}) {
  // showWaitingForPayment: true когда ровер уже на месте, но оплата ещё не подтверждена
  const showWaitingForPayment = stage >= 6 && paymentOnDelivery && !paymentConfirmed;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 bg-rzd-red/10 text-rzd-red px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
          <span className="w-2 h-2 rounded-full bg-rzd-red animate-pulse" /> Заказ в работе
        </div>
        <h1 className="text-display text-3xl sm:text-5xl font-bold mb-1">
          ОТСЛЕЖИВАНИЕ ДОСТАВКИ
        </h1>
        <p className="text-xs sm:text-sm text-neutral-500 break-words">
          № {orderNumber} · поезд {train.number} · вагон {wagon} · {station}
        </p>
      </div>

      <RoverScene stage={stage} />

      <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden">
        {PROGRESS_STAGES.map((s, i) => {
          const isDone = i < stage;
          const isActive = i === stage;
          const isFuture = i > stage;
          const Icon = s.icon;
          return (
            <div
              key={s.id}
              className={`relative px-5 py-4 flex items-start gap-4 border-b border-neutral-100 last:border-0 transition ${
                isActive ? 'bg-rzd-red/5' : ''
              }`}
            >
              {i < PROGRESS_STAGES.length - 1 && (
                <div
                  className={`absolute left-[2.65rem] top-[3.5rem] w-0.5 h-[calc(100%-1.75rem)] transition-colors ${
                    isDone ? 'bg-rzd-red' : 'bg-neutral-200'
                  }`}
                />
              )}

              <div
                className={`relative z-10 w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                  isDone
                    ? 'bg-rzd-red text-white'
                    : isActive
                    ? 'bg-white border-2 border-rzd-red text-rzd-red animate-pulse-red'
                    : 'bg-neutral-100 text-neutral-400'
                }`}
              >
                {isDone ? (
                  <Check className="w-5 h-5" />
                ) : isActive ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Icon className="w-5 h-5" />
                )}
              </div>

              <div className="flex-1 pt-1 min-w-0">
                <div className={`font-bold ${isFuture ? 'text-neutral-400' : ''}`}>{s.title}</div>
                <div className={`text-xs sm:text-sm ${isFuture ? 'text-neutral-300' : 'text-neutral-500'}`}>
                  {s.text}
                </div>
              </div>

              {isDone && <div className="text-[11px] text-neutral-400 pt-1.5 font-semibold flex-shrink-0">✓ выполнено</div>}
              {isActive && (
                <div className="text-[11px] text-rzd-red pt-1.5 font-bold uppercase flex-shrink-0">сейчас</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Если оплата при получении и ровер на месте — показываем "Ожидание оплаты" */}
      {showWaitingForPayment && <WaitingForPaymentScene />}

      {/* Кнопка "Открыть ячейку" — только когда оплата подтверждена */}
      {stage >= 6 && !cellOpened && !showWaitingForPayment && (
        <div className="mt-6 bg-white rounded-2xl border-2 border-rzd-red p-5 sm:p-7 animate-slide-up">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-600">
              Ровер на месте · вагон {wagon}
            </div>
          </div>

          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
              <div>
                <div className="text-xs uppercase font-bold text-neutral-500 tracking-wider mb-1">
                  Номер ячейки
                </div>
                <div className="text-display text-5xl sm:text-6xl font-bold text-rzd-red leading-none">
                  {cellNumber}
                </div>
              </div>
              <div>
                <div className="text-xs uppercase font-bold text-neutral-500 tracking-wider mb-1">
                  Код доступа
                </div>
                <div className="font-mono text-3xl sm:text-4xl font-bold tracking-[0.3em] leading-none">
                  {cellCode}
                </div>
              </div>
            </div>

            <button
              onClick={onOpenCell}
              className="w-full h-12 rounded-lg font-bold uppercase tracking-wider transition flex items-center justify-center gap-2 bg-rzd-red hover:bg-rzd-red-dark text-white"
            >
              <Lock className="w-5 h-5" />
              Открыть ячейку
            </button>
          </div>
        </div>
      )}

      {cellOpened && (
        <div className="mt-6">
          <CellOpenedScene orderItemsCount={itemsCount || 1} />
        </div>
      )}
    </div>
  );
}
