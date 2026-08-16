import { useState, useRef, useLayoutEffect } from 'react';
import { revenue, recentPayments } from '../data';

const filters = ['7D', '30D', '3M', '6M'];

function FilterPills({ value, onChange }) {
  const rowRef = useRef(null);
  const [thumb, setThumb] = useState({ x: 0, w: 0 });

  useLayoutEffect(() => {
    const btn = rowRef.current?.querySelector(`[data-filter="${value}"]`);
    if (!btn) return;
    setThumb({ x: btn.offsetLeft, w: btn.offsetWidth });
  }, [value]);

  return (
    <div ref={rowRef} className="filter-pills">
      <div
        className="filter-pills-thumb"
        style={{ width: thumb.w, transform: `translateX(${thumb.x}px)` }}
      />
      {filters.map((f) => (
        <button
          key={f}
          type="button"
          data-filter={f}
          className="press-in"
          onClick={() => onChange(f)}
          style={{
            position: 'relative',
            zIndex: 1,
            height: 32,
            padding: '0 14px',
            borderRadius: 100,
            fontSize: 13,
            fontWeight: 500,
            border: 'none',
            background: value === f ? 'transparent' : 'var(--surface)',
            color: value === f ? '#fff' : '#5A5563',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            flexShrink: 0,
            fontFamily: 'Nunito, sans-serif',
            transition: 'color 0.2s ease, background 0.2s ease, transform 0.15s ease',
          }}
        >
          {f}
        </button>
      ))}
    </div>
  );
}

function formatNaira(amount) {
  return '₦' + amount.toLocaleString();
}

function formatShortNaira(amount) {
  if (amount >= 1000) return '₦' + Math.round(amount / 1000) + 'k';
  return '₦' + amount;
}

function niceMax(value) {
  if (value <= 0) return 1;
  const exp = 10 ** Math.floor(Math.log10(value));
  const n = value / exp;
  const nice = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return nice * exp;
}

export default function Revenue() {
  const [activeFilter, setActiveFilter] = useState('30D');
  const breakdown = revenue.breakdown[activeFilter];
  const max = niceMax(Math.max(...breakdown.data.map((d) => d.value)));
  const ticks = [0, Math.round(max / 3), Math.round((max * 2) / 3), max];
  const plotH = 110;

  return (
    <div className="page-content" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* ── Top bar ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 0' }}>
        <span style={{ fontSize: 24, fontWeight: 800, color: '#1C1820', letterSpacing: '-0.01em' }}>Revenue</span>
        <div style={{
          width: 48,
          height: 48,
          borderRadius: '50%',
          border: '1.5px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ width: 24, height: 24, flexShrink: 0 }}>
            <path
              d="M9.32 11.68 11.88 14.24 14.44 11.68"
              stroke="#5A5563"
              strokeWidth="1.5"
              strokeMiterlimit="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M11.88 4v10.17"
              stroke="#5A5563"
              strokeWidth="1.5"
              strokeMiterlimit="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M20 12.18c0 4.42-3 8-8 8s-8-3.58-8-8"
              stroke="#5A5563"
              strokeWidth="1.5"
              strokeMiterlimit="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* ── Revenue hero ── */}
      <div style={{
        display: 'flex', flexDirection: 'column', gap: 4,
      }}>
        <span style={{ fontSize: 12, fontWeight: 500, color: '#5A5563' }}>This month · {revenue.monthLabel}</span>
        <span style={{ fontSize: 32, fontWeight: 700, color: '#1C1820', letterSpacing: '-0.02em' }}>{formatNaira(revenue.thisMonth)}</span>
        <span style={{ fontSize: 12, fontWeight: 500, color: '#067034' }}>↑ {revenue.changePercent}% vs last month</span>
      </div>

      {/* ── Breakdown chart ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: '#1C1820' }}>{breakdown.title}</span>
        <FilterPills value={activeFilter} onChange={setActiveFilter} />

        <div style={{
          background: 'var(--surface)', border: 'none', borderRadius: 16,
          padding: 20, display: 'flex', flexDirection: 'column', gap: 12,
        }}>
          <div style={{ position: 'relative', height: plotH + 18 }}>
            <div style={{ position: 'absolute', left: 0, top: 18, bottom: 0, width: 22 }}>
              {ticks.map((tick) => (
                <span
                  key={tick}
                  style={{
                    position: 'absolute',
                    left: 0,
                    bottom: `${(tick / max) * 100}%`,
                    transform: 'translateY(50%)',
                    fontSize: 10,
                    fontWeight: 400,
                    color: '#8A8493',
                    lineHeight: 1,
                  }}
                >
                  {tick >= 1000 ? `${Math.round(tick / 1000)}k` : Math.round(tick)}
                </span>
              ))}
            </div>

            <div style={{ position: 'absolute', left: 22, right: 0, top: 0, bottom: 0 }}>
              <div style={{ position: 'absolute', left: 0, right: 0, top: 18, bottom: 0 }}>
                {ticks.map((tick) => (
                  <div
                    key={tick}
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      bottom: `${(tick / max) * 100}%`,
                      borderTop: '1px dashed rgba(200, 195, 192, 0.4)',
                      pointerEvents: 'none',
                    }}
                  />
                ))}
              </div>

              <div
                key={activeFilter}
                style={{
                  display: 'flex',
                  gap: 16,
                  padding: '0 8px',
                  height: plotH + 18,
                  alignItems: 'flex-end',
                  position: 'relative',
                }}
              >
                {breakdown.data.map((week, i) => (
                  <div
                    key={week.label}
                    style={{
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      height: '100%',
                    }}
                  >
                    <span style={{
                      fontSize: 11,
                      fontWeight: 500,
                      color: week.active ? 'var(--indigo)' : '#1C1820',
                      marginBottom: 4,
                    }}>
                      {formatShortNaira(week.value)}
                    </span>
                    <div
                      className="load-bar-up"
                      style={{
                        width: '100%',
                        height: Math.max(4, (week.value / max) * plotH),
                        borderRadius: '12px 12px 0 0',
                        background: 'var(--indigo)',
                        opacity: week.active ? 1 : 0.7,
                        animationDelay: `${i * 0.08}s`,
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 16, marginTop: 6, paddingLeft: 30, paddingRight: 8 }}>
            {breakdown.data.map((week) => (
              <span
                key={week.label}
                style={{
                  flex: 1,
                  textAlign: 'center',
                  fontSize: 11,
                  fontWeight: week.active ? 600 : 400,
                  color: week.active ? 'var(--indigo)' : '#8A8493',
                }}
              >
                {week.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Recent payments ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: '#1C1820' }}>Recent payments</span>
          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--indigo)', cursor: 'pointer' }}>View all</span>
        </div>

        {recentPayments.map((payment, i) => (
          <div
            key={i}
            style={{
              padding: '12px 0',
              background: 'transparent',
              display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 12,
            }}
          >
            {/* Success icon */}
            <div style={{
              width: 36, height: 36, borderRadius: '50%', background: '#E8F5EE',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8.5l3 3 7-7" stroke="#067034" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>

            {/* Text column */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#1C1820' }}>{payment.tenant} · {payment.apt}</span>
              <span style={{ fontSize: 12, fontWeight: 400, color: '#8A8493' }}>{payment.time}</span>
            </div>

            {/* Amount */}
            <span style={{ fontSize: 14, fontWeight: 600, color: '#067034' }}>+{formatNaira(payment.amount)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
