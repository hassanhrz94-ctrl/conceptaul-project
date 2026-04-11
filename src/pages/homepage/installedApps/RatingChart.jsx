import React, { useEffect, useRef } from 'react';

const ratings = [
  { star: 5, value: 90, count: 1840 },
  { star: 4, value: 70, count: 1420 },
  { star: 3, value: 50, count: 940  },
  { star: 2, value: 30, count: 480  },
  { star: 1, value: 15, count: 210  },
];

const COLORS = ['#D85A30', '#BA7517', '#639922', '#1D9E75', '#378ADD'];

const avg = (
  ratings.reduce((s, r) => s + r.star * r.count, 0) /
  ratings.reduce((s, r) => s + r.count, 0)
).toFixed(1);

export default function RatingChart() {
  const barRefs = useRef([]);

  useEffect(() => {
    barRefs.current.forEach((el, i) => {
      if (!el) return;
      el.style.width = '0%';
      setTimeout(() => {
        el.style.transition = 'width 0.6s cubic-bezier(.4,0,.2,1)';
        el.style.width = ratings[i].value + '%';
      }, 80 + i * 90);
    });
  }, []);

  return (
    <div className="font-sans max-w-sm p-8">
      {/* Header */}
      <div className="flex justify-between items-end mb-8">
        <h2 className="text-2xl font-extrabold tracking-tight">Ratings</h2>
        <div className="flex flex-col items-end">
          <span className="text-5xl font-extrabold leading-none">{avg}</span>
          <span className="text-xs text-gray-400 mt-1">avg rating</span>
        </div>
      </div>

      {/* Bars */}
      <div className="space-y-3">
        {ratings.map((item, i) => (
          <div
            key={item.star}
            className="flex items-center gap-3 group cursor-default"
          >
            {/* Label */}
            <span className="w-5 text-right text-xs font-bold text-gray-400">
              {item.star}★
            </span>

            {/* Track */}
            <div className="flex-1 h-7 bg-gray-100 rounded overflow-hidden relative border border-gray-200">
              <div
                ref={el => (barRefs.current[i] = el)}
                className="h-full rounded flex items-center px-2.5"
                style={{ width: 0, backgroundColor: COLORS[i] }}
              >
                <span className="text-[11px] font-bold text-white/85 tracking-wide">
                  {item.value}%
                </span>
              </div>
            </div>

            {/* Count */}
            <span className="w-9 text-right text-xs text-gray-400">
              {(item.count / 1000).toFixed(1)}k
            </span>
          </div>
        ))}
      </div>

      {/* Star display */}
      <div className="flex gap-1 mt-6 pt-5 border-t border-gray-200">
        {[1, 2, 3, 4, 5].map(s => (
          <span
            key={s}
            className="text-xl"
            style={{ opacity: s <= Math.round(avg) ? 1 : 0.2 }}
          >
            ★
          </span>
        ))}
      </div>
    </div>
  );
}