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
        <span style={{ fontSize: 24, fontWeight: 600, color: '#1A1814', letterSpacing: '-0.01em' }}>Revenue</span>
        <div style={{ width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" stroke="#6B6860" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      {/* ── Revenue hero card ── */}
      <div style={{
        background: '#fff', border: '1px solid #E2DED7', borderRadius: 16,
        padding: 20, display: 'flex', flexDirection: 'column', gap: 4,
      }}>
        <span style={{ fontSize: 12, fontWeight: 500, color: '#6B6860' }}>This month · {revenue.monthLabel}</span>
        <span style={{ fontSize: 32, fontWeight: 700, color: '#1A1814', letterSpacing: '-0.02em' }}>{formatNaira(revenue.thisMonth)}</span>
        <span style={{ fontSize: 12, fontWeight: 500, color: '#067034' }}>↑ {revenue.changePercent}% vs last month</span>
      </div>

      {/* ── Weekly chart card ── */}
      <div style={{
        background: '#fff', border: '1px solid #E2DED7', borderRadius: 16,
        padding: 20, display: 'flex', flexDirection: 'column', gap: 16,
      }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: '#1A1814' }}>Weekly breakdown</span>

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
                color: week.active ? '#5258ED' : '#1A1814',
                marginBottom: 4,
              }}>
                {formatShortNaira(week.value)}
              </span>

              {/* Bar */}
              <div style={{
                width: '100%',
                height: week.height,
                borderRadius: '6px 6px 0 0',
                background: '#5258ED',
                opacity: week.active ? 1 : 0.7,
              }} />

              {/* Week label */}
              <span style={{
                fontSize: 11,
                fontWeight: week.active ? 600 : 400,
                color: week.active ? '#5258ED' : '#A09890',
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
          <span style={{ fontSize: 14, fontWeight: 600, color: '#1A1814' }}>Recent payments</span>
          <span style={{ fontSize: 13, fontWeight: 500, color: '#5258ED', cursor: 'pointer' }}>View all</span>
        </div>

        {recentPayments.map((payment, i) => (
          <div
            key={i}
            style={{
              borderRadius: 12, padding: '14px 16px',
              background: '#fff', border: '1px solid #E2DED7',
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
              <span style={{ fontSize: 13, fontWeight: 600, color: '#1A1814' }}>{payment.tenant} · {payment.apt}</span>
              <span style={{ fontSize: 12, fontWeight: 400, color: '#A09890' }}>{payment.time}</span>
            </div>

            {/* Amount */}
            <span style={{ fontSize: 14, fontWeight: 600, color: '#067034' }}>+{formatNaira(payment.amount)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
