import { revenue, recentPayments } from '../data';

function formatNaira(amount) {
  return '₦' + amount.toLocaleString();
}

function formatShortNaira(amount) {
  if (amount >= 1000) return '₦' + Math.round(amount / 1000) + 'k';
  return '₦' + amount;
}

export default function Revenue() {
  const maxHeight = Math.max(...revenue.weekly.map((w) => w.height));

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

      {/* ── Weekly chart card ── */}
      <div style={{
        background: 'var(--surface)', border: 'none', borderRadius: 16,
        padding: 20, display: 'flex', flexDirection: 'column', gap: 16,
      }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: '#1C1820' }}>Weekly breakdown</span>

        <div style={{
          display: 'flex', gap: 16, padding: '0 8px', height: 110,
          alignItems: 'flex-end',
        }}>
          {revenue.weekly.map((week, i) => (
            <div
              key={i}
              style={{
                flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
                justifyContent: 'flex-end', height: '100%', position: 'relative',
              }}
            >
              {/* Value label */}
              <span style={{
                fontSize: 11, fontWeight: 500,
                color: week.active ? 'var(--indigo)' : '#1C1820',
                marginBottom: 4,
              }}>
                {formatShortNaira(week.value)}
              </span>

              {/* Bar */}
              <div
                className="load-bar-up"
                style={{
                  width: '100%',
                  height: week.height,
                  borderRadius: '12px 12px 0 0',
                  background: 'var(--indigo)',
                  opacity: week.active ? 1 : 0.7,
                  animationDelay: `${i * 0.08}s`,
                }}
              />

              {/* Week label */}
              <span style={{
                fontSize: 11,
                fontWeight: week.active ? 600 : 400,
                color: week.active ? 'var(--indigo)' : '#8A8493',
                marginTop: 6,
              }}>
                {week.label}
              </span>
            </div>
          ))}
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
