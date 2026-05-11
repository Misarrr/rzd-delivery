import React from 'react';

/**
 * Логотип ровера. Тёмная "морда" с фарами расположена СПРАВА —
 * чтобы при движении слева направо (в анимации доставки) ровер
 * ехал НОСОМ ВПЕРЁД, а не задом.
 *
 * variant:
 *   'default' — полноцветный с тёмной обводкой (для светлых фонов)
 *   'simple'  — упрощённый одноцветный силуэт (для маленьких иконок на красном фоне)
 *   'dark'    — полноцветный без тёмной обводки (для тёмных фонов: страница доставки)
 */
export function RoverLogo({ size = 32, className = '', variant = 'default' }) {
  if (variant === 'simple') {
    // Упрощённый ровер для иконки в хедере. Здесь направление не критично —
    // оставляем симметричным, но купол смещаем к центру.
    return (
      <svg width={size} height={size} viewBox="0 0 80 80" className={className} xmlns="http://www.w3.org/2000/svg">
        <path d="M 26 22 Q 26 8 40 8 Q 54 8 54 22 Z" fill="currentColor" />
        <rect x="10" y="22" width="60" height="34" rx="4" fill="currentColor" />
        <circle cx="40" cy="16" r="4" fill="#E21A1A" />
        {/* Три полоски-фары СПРАВА */}
        <rect x="56" y="28" width="3" height="22" rx="1" fill="#E21A1A" opacity="0.85" />
        <rect x="61" y="28" width="3" height="22" rx="1" fill="#E21A1A" opacity="0.85" />
        <rect x="66" y="28" width="3" height="22" rx="1" fill="#E21A1A" opacity="0.85" />
        <circle cx="20" cy="65" r="8" fill="#1a1a1a" />
        <circle cx="20" cy="65" r="3" fill="#666" />
        <circle cx="34" cy="65" r="8" fill="#1a1a1a" />
        <circle cx="34" cy="65" r="3" fill="#666" />
        <circle cx="48" cy="65" r="8" fill="#1a1a1a" />
        <circle cx="48" cy="65" r="3" fill="#666" />
        <circle cx="62" cy="65" r="8" fill="#1a1a1a" />
        <circle cx="62" cy="65" r="3" fill="#666" />
      </svg>
    );
  }

  const isDark = variant === 'dark';
  const strokeColor = isDark ? 'transparent' : '#1a1a1a';
  const strokeWidth = isDark ? 0 : 2;
  const wheelColor = isDark ? '#222' : '#1a1a1a';
  const wheelHubColor = isDark ? '#888' : '#666';

  return (
    <svg width={size} height={size} viewBox="0 0 110 80" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Мини-индикатор сверху купола */}
      <circle cx="82" cy="6" r="2" fill="#E21A1A" />

      {/* КУПОЛ-ГОЛОВА (теперь смещён вправо, ближе к "морде") */}
      <path d="M 70 22 Q 70 8 82 8 Q 94 8 94 22 Z" fill="#2a2a2a" />

      {/* Глаз-камера в куполе */}
      <circle cx="82" cy="16" r="4.5" fill="#4DA8DA" />
      <circle cx="83.5" cy="14.5" r="1.3" fill="#fff" />

      {/* Основной БЕЛЫЙ корпус */}
      <rect
        x="2"
        y="22"
        width="106"
        height="40"
        rx="5"
        fill="#fff"
        stroke={strokeColor}
        strokeWidth={strokeWidth}
      />

      {/* Тёмно-серая ПЕРЕДНЯЯ часть СПРАВА (это морда) */}
      <rect x="76" y="22" width="32" height="40" rx="5" fill="#2a2a2a" />
      {/* убираем закругление слева от тёмной части */}
      <rect x="76" y="22" width="14" height="40" fill="#2a2a2a" />

      {/* Три вертикальные полоски-фары — справа (на морде) */}
      <rect x="86" y="30" width="4" height="24" rx="1" fill="#fff" opacity="0.95" />
      <rect x="93" y="30" width="4" height="24" rx="1" fill="#fff" opacity="0.95" />
      <rect x="100" y="30" width="4" height="24" rx="1" fill="#fff" opacity="0.95" />

      {/* Огромный красный логотип РЖД на белом боку (теперь слева) */}
      <text
        x="39"
        y="48"
        textAnchor="middle"
        fontFamily="Arial Black, Arial, sans-serif"
        fontSize="18"
        fontWeight="900"
        fill="#E21A1A"
      >
        РЖД
      </text>

      {/* Красная полоса РЖД в нижней части (под логотипом) */}
      <rect x="6" y="58" width="68" height="3" fill="#E21A1A" />

      {/* 4 крупных колеса */}
      <circle cx="20" cy="68" r="8" fill={wheelColor} />
      <circle cx="20" cy="68" r="3.2" fill={wheelHubColor} />
      <circle cx="44" cy="68" r="8" fill={wheelColor} />
      <circle cx="44" cy="68" r="3.2" fill={wheelHubColor} />
      <circle cx="68" cy="68" r="8" fill={wheelColor} />
      <circle cx="68" cy="68" r="3.2" fill={wheelHubColor} />
      <circle cx="92" cy="68" r="8" fill={wheelColor} />
      <circle cx="92" cy="68" r="3.2" fill={wheelHubColor} />
    </svg>
  );
}
