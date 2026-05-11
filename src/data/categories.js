import {
  Milk, Apple, Coffee, Sparkles, Pill, ShoppingBag, Baby, Gift, Cookie,
} from 'lucide-react';

export const CATEGORIES = [
  { id: 'dairy',     name: 'Молочная продукция', icon: Milk,        color: '#4A90E2', image: '/categories/dairy.png' },
  { id: 'fruits',    name: 'Фрукты и овощи',     icon: Apple,       color: '#7BB35D', image: '/categories/fruits.jpg' },
  { id: 'grocery',   name: 'Бакалея и напитки',  icon: Coffee,      color: '#B8804A', image: '/categories/grocery.webp' },
  { id: 'snacks',    name: 'Снеки и сладости',   icon: Cookie,      color: '#E8A33D', image: '/categories/snacks.jpg' },
  { id: 'hygiene',   name: 'Гигиена',            icon: Sparkles,    color: '#5DA5A5', image: '/categories/hygiene.jpg' },
  { id: 'medicine',  name: 'Медикаменты',         icon: Pill,        color: '#D74545', image: '/categories/medicine.jpg' },
  { id: 'tableware', name: 'Столовые приборы',    icon: ShoppingBag, color: '#8B7BA8', image: '/categories/tableware.webp' },
  { id: 'baby',      name: 'Детям',              icon: Baby,        color: '#E89BB5', image: '/categories/baby.png' },
  { id: 'souvenirs', name: 'Сувениры РЖД',       icon: Gift,        color: '#E21A1A', image: '/categories/souvenirs.png' },
];
