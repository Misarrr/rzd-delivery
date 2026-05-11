import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
import { CartDrawer } from './components/CartDrawer.jsx';
import { AuthModal } from './components/AuthModal.jsx';
import { ProfileModal } from './components/ProfileModal.jsx';
import { PaymentModal } from './components/PaymentModal.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { TrainsPage } from './pages/TrainsPage.jsx';
import { WagonPage } from './pages/WagonPage.jsx';
import { StationPage } from './pages/StationPage.jsx';
import { CatalogPage } from './pages/CatalogPage.jsx';
import { CheckoutPage } from './pages/CheckoutPage.jsx';
import { ProgressPage } from './pages/ProgressPage.jsx';
import { SuccessPage } from './pages/SuccessPage.jsx';
import { generateTrains, findTrainByNumber } from './data/trains.js';
import { ALL_PRODUCTS } from './data/products.js';
import {
  getCurrentUser,
  logoutUser,
  addCard as addCardStore,
  addOrder as addOrderStore,
} from './utils/userStore.js';

export default function App() {
  // Маршрут / навигация
  const [step, setStep] = useState('home');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const [trains, setTrains] = useState([]);
  const [selectedTrain, setSelectedTrain] = useState(null);
  const [selectedWagon, setSelectedWagon] = useState(null);
  const [selectedStop, setSelectedStop] = useState(null);

  // Корзина
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);

  // Каталог
  const [activeCategory, setActiveCategory] = useState('dairy');
  const [search, setSearch] = useState('');
  const [unavailable, setUnavailable] = useState(new Set());

  // Юзер / профиль
  const [user, setUser] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [profileOpen, setProfileOpen] = useState(false);

  // Оформление
  const [orderEmail, setOrderEmail] = useState('');
  const [orderPhone, setOrderPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [paymentOnDelivery, setPaymentOnDelivery] = useState(false);
  const [priorityDelivery, setPriorityDelivery] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);

  // Прогресс
  const [progressStage, setProgressStage] = useState(0);
  const [orderNumber, setOrderNumber] = useState('');
  const [cellNumber, setCellNumber] = useState('');
  const [cellCode, setCellCode] = useState('');
  const [cellOpened, setCellOpened] = useState(false);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);

  // Таймер
  const [minutesToArrival, setMinutesToArrival] = useState(null);

  // Восстановление сессии при загрузке
  useEffect(() => {
    getCurrentUser().then(u => { if (u) setUser(u); });
  }, []);

  const refreshUser = useCallback(() => {
    getCurrentUser().then(u => setUser(u));
  }, []);

  // При выборе станции — генерируем недоступные товары и устанавливаем таймер
  useEffect(() => {
    if (selectedStop) {
      const seedStr = selectedStop.city;
      let seed = 0;
      for (let i = 0; i < seedStr.length; i++) seed += seedStr.charCodeAt(i);
      const rng = (i) => ((seed * 9301 + i * 49297) % 233280) / 233280;

      const unavail = new Set();
      ALL_PRODUCTS.forEach((p, idx) => {
        if (rng(idx) < 0.13) unavail.add(p.id);
      });
      setUnavailable(unavail);
      setMinutesToArrival(selectedStop.arrivalIn);
    }
  }, [selectedStop]);

  // Тикающий таймер
  useEffect(() => {
    if (minutesToArrival === null || step === 'success' || step === 'progress') return;
    const interval = setInterval(() => {
      setMinutesToArrival((m) => (m !== null && m > 0 ? m - 1 : 0));
    }, 60000);
    return () => clearInterval(interval);
  }, [minutesToArrival, step]);

  // Анимация прогресса доставки — по 10 секунд на этап
  useEffect(() => {
    if (step !== 'progress') return;
    if (progressStage >= 6) return;
    const t = setTimeout(() => setProgressStage((s) => s + 1), 10000);
    return () => clearTimeout(t);
  }, [step, progressStage]);

  // Для оплаты при получении: после прибытия ровера ждём 7 сек,
  // потом "автоматически" подтверждаем оплату на терминале ровера
  useEffect(() => {
    if (step !== 'progress') return;
    if (progressStage < 6) return;
    if (!paymentOnDelivery) return;
    if (paymentConfirmed) return;
    const t = setTimeout(() => setPaymentConfirmed(true), 7000);
    return () => clearTimeout(t);
  }, [step, progressStage, paymentOnDelivery, paymentConfirmed]);

  // При смене станции — если активная категория пустая, переключаемся на первую непустую
  useEffect(() => {
    if (!unavailable.size) return;
    const hasItemsInActive = ALL_PRODUCTS.some(
      (p) => p.cat === activeCategory && !unavailable.has(p.id)
    );
    if (!hasItemsInActive) {
      const firstAvailableCat = ALL_PRODUCTS.find((p) => !unavailable.has(p.id))?.cat;
      if (firstAvailableCat) setActiveCategory(firstAvailableCat);
    }
  }, [unavailable, activeCategory]);

  const filteredProducts = useMemo(() => {
    return ALL_PRODUCTS.filter((p) => {
      if (unavailable.has(p.id)) return false;
      if (p.cat !== activeCategory) return false;
      if (search && !`${p.name} ${p.brand}`.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [activeCategory, search, unavailable]);

  // Корзина — производные значения
  const cartItems = useMemo(() => {
    return Object.entries(cart)
      .map(([id, count]) => {
        const product = ALL_PRODUCTS.find((p) => p.id === id);
        return product ? { ...product, count } : null;
      })
      .filter(Boolean);
  }, [cart]);

  const cartTotal = useMemo(
    () => cartItems.reduce((sum, i) => sum + i.price * i.count, 0),
    [cartItems]
  );
  const cartCount = useMemo(
    () => cartItems.reduce((sum, i) => sum + i.count, 0),
    [cartItems]
  );
  const finalTotal = priorityDelivery ? Math.round(cartTotal * 1.1) : cartTotal;

  const addToCart = (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const removeFromCart = (id) =>
    setCart((c) => {
      const newCart = { ...c };
      if (newCart[id] > 1) newCart[id] -= 1;
      else delete newCart[id];
      return newCart;
    });
  const deleteFromCart = (id) =>
    setCart((c) => {
      const newCart = { ...c };
      delete newCart[id];
      return newCart;
    });

  // Логика времени до прибытия:
  //  ≥ 30 мин — обычная доставка
  //  20-29 мин — нужна приоритетная доставка (+10%)
  //  < 20 мин — заказ невозможен
  const timeStatus = useMemo(() => {
    if (minutesToArrival === null) return { ok: true };
    if (minutesToArrival < 20) return { ok: false, reason: 'too_late' };
    if (minutesToArrival < 30) return { ok: true, warning: 'tight', requiresPriority: true };
    return { ok: true };
  }, [minutesToArrival]);

  useEffect(() => {
    if (timeStatus.requiresPriority) setPriorityDelivery(true);
  }, [timeStatus.requiresPriority]);

  const generateOrderData = () => {
    const num = `RZD-${Date.now().toString().slice(-6)}-${Math.floor(Math.random() * 900 + 100)}`;
    const cell = `${Math.floor(Math.random() * 8 + 1)}${String.fromCharCode(65 + Math.floor(Math.random() * 5))}`;
    const code = String(Math.floor(Math.random() * 900000 + 100000));
    setOrderNumber(num);
    setCellNumber(cell);
    setCellCode(code);
    return { num, cell, code };
  };

  const handleLoggedIn = (loggedUser) => {
    setUser(loggedUser);
    setAuthOpen(false);
  };

  const handleLogout = () => {
    logoutUser();
    setUser(null);
    setProfileOpen(false);
  };

  // Когда пользователь нажал "Оплатить" на чекауте
  const handleCheckoutSubmit = ({ email, phone }) => {
    setOrderEmail(email);
    setOrderPhone(phone);

    // Если оплата при получении — модалку карты не открываем,
    // payment НЕ confirmed (юзер заплатит на терминале ровера)
    if (paymentOnDelivery) {
      setPaymentConfirmed(false);
      generateOrderData();
      setProgressStage(0);
      setStep('progress');
      return;
    }

    // СБП — мгновенная "оплата" по QR
    if (paymentMethod === 'sbp') {
      setPaymentConfirmed(true);
      generateOrderData();
      setProgressStage(0);
      setStep('progress');
      return;
    }

    // Иначе (картой онлайн) — открываем модалку оплаты
    setPaymentOpen(true);
  };

  // Платёж прошёл (модалка оплаты вызвала onPaid)
  const handlePaid = async (payload) => {
    if (payload.saveCard && payload.cardData && user) {
      await addCardStore({
        number: payload.cardData.number,
        expiry: payload.cardData.expiry,
        cvc: payload.cardData.cvc,
        label: `${payload.cardData.brand} •••${payload.cardData.number.slice(-4)}`,
      });
      refreshUser();
    }
    setPaymentOpen(false);
    setPaymentConfirmed(true);
    generateOrderData();
    setProgressStage(0);
    setStep('progress');
  };

  const resetAll = () => {
    setStep('home');
    setCart({});
    setSelectedTrain(null);
    setSelectedWagon(null);
    setSelectedStop(null);
    setProgressStage(0);
    setCellOpened(false);
    setPaymentConfirmed(false);
    setOrderEmail('');
    setOrderPhone('');
    setPriorityDelivery(false);
    setPaymentOnDelivery(false);
    setFrom('');
    setTo('');
    setDate('');
    setMinutesToArrival(null);
  };

  return (
    <div className="min-h-screen bg-stone-50 text-neutral-900">
      <Header
        user={user}
        onAuth={() => {
          setAuthMode('login');
          setAuthOpen(true);
        }}
        onProfile={() => setProfileOpen(true)}
        cartCount={cartCount}
        onCart={() => setCartOpen(true)}
        onHome={() => setStep('home')}
        showCart={step === 'catalog'}
      />

      <div key={step}>
        {step === 'home' && (
          <HomePage
            from={from} setFrom={setFrom}
            to={to} setTo={setTo}
            date={date} setDate={setDate}
            onSearch={() => {
              if (!from || !to || !date || from === to) return;
              setTrains(generateTrains(from, to, date));
              setStep('trains');
            }}
            onSearchByNumber={(numberInput) => {
              const train = findTrainByNumber(numberInput, date);
              if (!train) return false;
              // Симулируем "найден один поезд" — сразу переходим к выбору вагона,
              // подставляя from/to из найденного поезда
              setFrom(train.from);
              setTo(train.to);
              setSelectedTrain(train);
              setTrains([train]);
              setStep('wagon');
              return true;
            }}
          />
        )}

        {step === 'trains' && (
          <TrainsPage
            trains={trains} from={from} to={to} date={date}
            onBack={() => setStep('home')}
            onSelect={(t) => { setSelectedTrain(t); setStep('wagon'); }}
          />
        )}

        {step === 'wagon' && selectedTrain && (
          <WagonPage
            train={selectedTrain}
            onBack={() => setStep('trains')}
            onSelect={(w) => { setSelectedWagon(w); setStep('station'); }}
          />
        )}

        {step === 'station' && selectedTrain && (
          <StationPage
            train={selectedTrain}
            onBack={() => setStep('wagon')}
            onSelect={(s) => {
              setSelectedStop(s);
              if (s.requiresPriority) setPriorityDelivery(true);
              setStep('catalog');
            }}
          />
        )}

        {step === 'catalog' && selectedStop && (
          <CatalogPage
            station={selectedStop} train={selectedTrain} wagon={selectedWagon}
            activeCategory={activeCategory} setActiveCategory={setActiveCategory}
            search={search} setSearch={setSearch}
            products={filteredProducts} unavailable={unavailable}
            cart={cart} addToCart={addToCart} removeFromCart={removeFromCart}
            minutesToArrival={minutesToArrival}
            onCart={() => setCartOpen(true)}
            onBack={() => setStep('station')}
          />
        )}

        {step === 'checkout' && (
          <CheckoutPage
            items={cartItems} total={cartTotal} finalTotal={finalTotal}
            priorityDelivery={priorityDelivery}
            minutesToArrival={minutesToArrival}
            timeStatus={timeStatus}
            email={orderEmail} setEmail={setOrderEmail}
            phone={orderPhone} setPhone={setOrderPhone}
            paymentMethod={paymentMethod} setPaymentMethod={setPaymentMethod}
            paymentOnDelivery={paymentOnDelivery} setPaymentOnDelivery={setPaymentOnDelivery}
            user={user}
            onClose={() => setStep('catalog')}
            onSubmit={handleCheckoutSubmit}
            train={selectedTrain} wagon={selectedWagon} station={selectedStop?.city}
          />
        )}

        {step === 'progress' && (
          <ProgressPage
            stage={progressStage}
            cellNumber={cellNumber} cellCode={cellCode} cellOpened={cellOpened}
            itemsCount={cartCount}
            paymentOnDelivery={paymentOnDelivery}
            paymentConfirmed={paymentConfirmed}
            onOpenCell={async () => {
              setCellOpened(true);
              setTimeout(async () => {
                const orderRecord = {
                  id: orderNumber,
                  total: finalTotal,
                  items: cartItems,
                  date: new Date().toISOString(),
                  station: selectedStop.city,
                  train: selectedTrain.number,
                };
                if (user) {
                  await addOrderStore(orderRecord);
                  refreshUser();
                }
                setStep('success');
              }, 10000);
            }}
            wagon={selectedWagon} train={selectedTrain}
            station={selectedStop?.city} orderNumber={orderNumber}
          />
        )}

        {step === 'success' && (
          <SuccessPage onHome={resetAll} orderNumber={orderNumber} />
        )}
      </div>

      {cartOpen && (
        <CartDrawer
          items={cartItems} total={cartTotal}
          onClose={() => setCartOpen(false)}
          addToCart={addToCart} removeFromCart={removeFromCart} deleteFromCart={deleteFromCart}
          timeStatus={timeStatus}
          onCheckout={() => {
            if (!timeStatus.ok) return;
            setCartOpen(false);
            setStep('checkout');
          }}
        />
      )}

      {authOpen && (
        <AuthModal
          mode={authMode} setMode={setAuthMode}
          onClose={() => setAuthOpen(false)}
          onLoggedIn={handleLoggedIn}
        />
      )}

      {profileOpen && user && (
        <ProfileModal
          user={user}
          onClose={() => setProfileOpen(false)}
          onLogout={handleLogout}
          onUserUpdated={refreshUser}
        />
      )}

      {paymentOpen && (
        <PaymentModal
          amount={finalTotal}
          user={user}
          onClose={() => setPaymentOpen(false)}
          onPaid={handlePaid}
        />
      )}

      <Footer />
    </div>
  );
}
