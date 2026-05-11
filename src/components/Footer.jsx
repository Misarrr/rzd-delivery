import React, { useState } from 'react';
import { X } from 'lucide-react';
import { RoverLogo } from './RoverLogo.jsx';

const INFO_PAGES = {
  catalog: {
    title: 'Каталог товаров',
    body: (
      <>
        <p className="mb-3">
          В каталоге РЖД Доставки представлено более 100 товаров первой необходимости в 9 категориях:
        </p>
        <ul className="list-disc pl-5 space-y-1 text-sm">
          <li>Молочное (молоко, йогурты, сыры, творог)</li>
          <li>Фрукты и овощи</li>
          <li>Бакалея и напитки (соки, кофе, чай, вода)</li>
          <li>Снеки и сладости (шоколад, чипсы, орехи)</li>
          <li>Гигиена (зубные пасты, мыло, ватные палочки)</li>
          <li>Медикаменты (парацетамол, бинты, антисептики)</li>
          <li>Столовые приборы (одноразовая посуда, салфетки)</li>
          <li>Детские товары (подгузники, пюре, соки)</li>
          <li>Сувениры РЖД (магниты, кружки, модели поездов, маскоты)</li>
        </ul>
        <p className="mt-3 text-sm text-neutral-500">
          Ассортимент на каждой станции может отличаться: часть товаров может быть временно недоступна.
        </p>
      </>
    ),
  },
  zone: {
    title: 'Зона доставки',
    body: (
      <>
        <p className="mb-3">
          Сервис РЖД Доставка работает на 19 крупнейших вокзалах России:
        </p>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
          <div>• Москва</div>
          <div>• Санкт-Петербург</div>
          <div>• Новосибирск</div>
          <div>• Владивосток</div>
          <div>• Красноярск</div>
          <div>• Краснодар</div>
          <div>• Волгоград</div>
          <div>• Иркутск</div>
          <div>• Нижний Новгород</div>
          <div>• Казань</div>
          <div>• Пермь</div>
          <div>• Екатеринбург</div>
          <div>• Новокузнецк</div>
          <div>• Ростов-на-Дону</div>
          <div>• Кемерово</div>
          <div>• Уфа</div>
          <div>• Рязань</div>
          <div>• Челябинск</div>
          <div>• Воронеж</div>
        </div>
        <p className="mt-3 text-sm text-neutral-500">
          Доставка возможна только на станциях, где у поезда длительная стоянка (от 20 минут).
        </p>
      </>
    ),
  },
  terms: {
    title: 'Условия использования',
    body: (
      <>
        <p className="mb-2">Сервис «РЖД Доставка» — это концептуальное демонстрационное приложение, разработанное для конкурса «Страна железных дорог».</p>
        <p className="mb-2"><strong>Как это работает:</strong></p>
        <ul className="list-disc pl-5 space-y-1 text-sm mb-3">
          <li>Заказ оформляется не позже чем за 30 минут до прибытия поезда на станцию (или за 20 минут — с приоритетной доставкой +10%).</li>
          <li>Стоянка поезда на станции должна быть не менее 20 минут.</li>
          <li>После оплаты заказ собирается на станции и доставляется роботом-ровером прямо к нужному вагону.</li>
          <li>Получение заказа — по QR-коду или цифровому коду из ячейки в ровере.</li>
        </ul>
        <p className="mb-2"><strong>Цены:</strong></p>
        <p className="text-sm mb-3">Цены в каталоге включают наценку за оперативность экстренной доставки. Это не обычная розничная цена, а стоимость с учётом срочности и логистики.</p>
        <p className="text-sm text-neutral-500"><em>В этом демо все процессы (оплата, прогресс ровера, открытие ячейки) эмулируются — реальной доставки и списания денег не происходит.</em></p>
      </>
    ),
  },
  payment: {
    title: 'Возврат и оплата',
    body: (
      <>
        <p className="mb-2"><strong>Способы оплаты:</strong></p>
        <ul className="list-disc pl-5 space-y-1 text-sm mb-3">
          <li>Картой онлайн (Visa, Mastercard, МИР)</li>
          <li>Через СБП (Систему быстрых платежей)</li>
          <li>При получении (только картой через терминал в ровере)</li>
        </ul>
        <p className="mb-2"><strong>Чек:</strong></p>
        <p className="text-sm mb-3">Электронный чек отправляется на указанный email сразу после оплаты заказа.</p>
        <p className="mb-2"><strong>Возврат:</strong></p>
        <p className="text-sm mb-3">Если ровер не успел доставить заказ к моменту отправления поезда — возврат средств происходит автоматически в течение 1-3 рабочих дней. Также возврат возможен в случае брака товара или его несоответствия описанию.</p>
        <p className="text-sm text-neutral-500"><em>В этом демо реальная оплата не производится.</em></p>
      </>
    ),
  },
};

function InfoModal({ pageKey, onClose }) {
  if (!pageKey) return null;
  const page = INFO_PAGES[pageKey];
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
      <div
        className="bg-white rounded-2xl w-full max-w-xl max-h-[85vh] overflow-hidden relative shadow-2xl animate-slide-up flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-br from-rzd-red to-rzd-red-darker text-white p-5 flex items-center justify-between">
          <h2 className="text-display text-2xl font-bold">{page.title}</h2>
          <button onClick={onClose} className="w-9 h-9 rounded-lg hover:bg-white/20 flex items-center justify-center">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto flex-1 text-neutral-800 leading-relaxed">
          {page.body}
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  const [openPage, setOpenPage] = useState(null);

  const links = [
    { key: 'catalog', label: 'Каталог товаров' },
    { key: 'zone', label: 'Зона доставки' },
    { key: 'terms', label: 'Условия использования' },
    { key: 'payment', label: 'Возврат и оплата' },
  ];

  return (
    <>
      <footer className="bg-neutral-900 text-white mt-20 py-10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1600 400">
            {[...Array(80)].map((_, i) => (
              <line key={i} x1={i * 20} y1="0" x2={i * 20} y2="400" stroke="white" strokeWidth="0.5" />
            ))}
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-9 h-9 bg-rzd-red rounded flex items-center justify-center">
                  <RoverLogo size={26} className="text-white" variant="simple" />
                </div>
                <div className="text-display text-xl font-bold">РЖД ДОСТАВКА</div>
              </div>
              <p className="text-sm text-neutral-400">
                Концептуальный сервис экстренной доставки на станциях РЖД с использованием роботов-доставщиков.
              </p>
            </div>
            <div>
              <div className="text-xs uppercase font-bold tracking-wider text-neutral-500 mb-3">Сервис</div>
              <ul className="space-y-1.5 text-sm">
                {links.map((l) => (
                  <li key={l.key}>
                    <button
                      onClick={() => setOpenPage(l.key)}
                      className="text-neutral-300 hover:text-white hover:underline transition text-left"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-xs uppercase font-bold tracking-wider text-neutral-500 mb-3">Концепт</div>
              <p className="text-sm text-neutral-300">
                Это учебный проект для конкурса «Страна железных дорог». Все процессы оплаты и доставки эмулируются.
              </p>
            </div>
          </div>
          <div className="border-t border-neutral-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
            <div>© 2026 РЖД Доставка · Концептуальный проект</div>
            <div>Сделано для конкурса «Страна железных дорог»</div>
          </div>
        </div>
      </footer>
      <InfoModal pageKey={openPage} onClose={() => setOpenPage(null)} />
    </>
  );
}
