import React, { useMemo } from 'react';
import { Loader2 } from 'lucide-react';

export function RailsDivider({ className = '' }) {
  return (
    <div className={`relative h-2 w-full overflow-hidden ${className}`}>
      <div className="absolute top-0 left-0 right-0 h-px bg-neutral-300" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-neutral-300" />
      <div
        className="h-full"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, transparent 0 8px, #d4d4d4 8px 9px, transparent 9px 16px)',
        }}
      />
    </div>
  );
}

export function RZDSpinner({ size = 24 }) {
  return <Loader2 className="animate-spin" style={{ width: size, height: size, color: '#E21A1A' }} />;
}

/**
 * Псевдо-QR-код. Это не настоящий QR — просто детерминированный
 * паттерн пикселей с тремя угловыми маркерами для визуального эффекта.
 * Для конкурсного концепта этого достаточно.
 */
export function FakeQR({ code, size = 140 }) {
  const grid = useMemo(() => {
    const seed = code.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
    const rng = (i) => ((seed * 9301 + i * 49297) % 233280) / 233280;
    const N = 21;
    const m = Array.from({ length: N }, (_, r) =>
      Array.from({ length: N }, (_, c) => rng(r * N + c) > 0.5)
    );
    // Угловые маркеры (как в настоящем QR)
    const marker = (sr, sc) => {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
          const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          m[sr + r][sc + c] = isBorder || isCenter;
        }
      }
    };
    marker(0, 0);
    marker(0, N - 7);
    marker(N - 7, 0);
    return m;
  }, [code]);

  return (
    <svg width={size} height={size} viewBox={`0 0 ${grid.length} ${grid.length}`}>
      <rect width={grid.length} height={grid.length} fill="white" />
      {grid.map((row, r) =>
        row.map(
          (on, c) => on && <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#000" />
        )
      )}
    </svg>
  );
}
