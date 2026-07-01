import { landlord, solar, battery, distribution, alerts } from '../data';

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function Dashboard() {
  return (
    <div className="page-content" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* ── Top bar ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <img src="/panda.svg" alt="Avatar" style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span style={{ fontSize: 16, fontWeight: 600, color: '#1A1814' }}>
              {landlord.estate}
            </span>
            <span style={{ fontSize: 13, fontWeight: 400, color: '#6B6860' }}>
              Apt 1A · {landlord.unitCount} units
            </span>
          </div>
        </div>
        <button
          style={{
            width: 48, height: 48, borderRadius: 8, background: '#5258ED',
            border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9z" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M13.73 21a2 2 0 01-3.46 0" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* ── Solar Generation Card ── */}
      <div style={{
        background: '#fff', border: '1px solid #E2DED7', borderRadius: 16,
        padding: 20, display: 'flex', flexDirection: 'column', gap: 16,
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="5" stroke="#D58206" strokeWidth="2"/>
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="#D58206" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span style={{ fontSize: 14, fontWeight: 600, color: '#1A1814' }}>Solar generation</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#067034' }} />
            <span style={{ fontSize: 12, fontWeight: 500, color: '#067034' }}>Generating</span>
          </div>
        </div>

        {/* Metrics row */}
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 12, fontWeight: 400, color: '#6B6860' }}>Current output</span>
            <span style={{ fontSize: 24, fontWeight: 700, color: '#1A1814', letterSpacing: '-0.01em' }}>{solar.currentOutputKw} kW</span>
            <span style={{ fontSize: 12, fontWeight: 400, color: '#A09890' }}>of {solar.peakCapacityKw} kW peak capacity</span>
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 12, fontWeight: 400, color: '#6B6860' }}>Today's generation</span>
            <span style={{ fontSize: 24, fontWeight: 700, color: '#1A1814', letterSpacing: '-0.01em' }}>{solar.todayGenerationKwh} kWh</span>
            <span style={{ fontSize: 12, fontWeight: 400, color: '#A09890' }}>produced since {solar.generatingSince}</span>
          </div>
        </div>

        {/* Capacity bar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 12, fontWeight: 500, color: '#6B6860' }}>Output capacity</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#1A1814' }}>{solar.capacityPercent}%</span>
          </div>
          <div style={{ height: 6, borderRadius: 100, background: '#EDE9E3' }}>
            <div style={{ height: 6, borderRadius: 100, background: '#D58206', width: `${solar.capacityPercent}%` }} />
          </div>
        </div>
      </div>

      {/* ── Battery Card ── */}
      <div style={{
        background: '#fff', border: '1px solid #E2DED7', borderRadius: 16,
        padding: '16px 20px', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 16,
      }}>
        {/* Battery icon — vertical */}
        <div style={{ width: 36, height: 48, flexShrink: 0, position: 'relative' }}>
          {/* Cap/nub */}
          <div style={{
            width: 14, height: 6, borderRadius: '3px 3px 0 0',
            background: '#067034', margin: '0 auto',
          }} />
          {/* Body */}
          <div style={{
            width: 36, height: 42, borderRadius: 6,
            border: '2.5px solid #067034',
            padding: 4,
            display: 'flex', flexDirection: 'column-reverse',
            gap: 2,
          }}>
            <div style={{ height: '25%', borderRadius: 2, background: '#067034' }} />
            <div style={{ height: '25%', borderRadius: 2, background: '#067034' }} />
            <div style={{ height: '25%', borderRadius: 2, background: '#067034' }} />
            <div style={{ height: '25%', borderRadius: 2, background: '#067034', opacity: 0.3 }} />
          </div>
        </div>

        {/* Text column */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: '#1A1814' }}>{battery.percent}%</span>
            <span style={{
              padding: '2px 8px', borderRadius: 100, background: '#E8F5EE',
              display: 'inline-flex', alignItems: 'center', gap: 4,
            }}>
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M5 8V2M2 5l3-3 3 3" stroke="#067034" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span style={{ fontSize: 11, fontWeight: 600, color: '#067034' }}>Charging</span>
            </span>
          </div>
          <span style={{ fontSize: 12, fontWeight: 400, color: '#6B6860' }}>
            ~{battery.backupHours} hrs backup · {battery.surplusKw} kW surplus charging
          </span>
        </div>
      </div>

      {/* ── Distribution Section ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: '#1A1814' }}>Distribution</span>

        {/* Load card */}
        <div style={{
          background: '#fff', border: '1px solid #E2DED7', borderRadius: 16,
          padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 10,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, fontWeight: 500, color: '#6B6860' }}>Total load</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#1A1814' }}>{distribution.totalLoadKw} kW of {distribution.totalCapacityKw} kW</span>
          </div>
          <div style={{ height: 6, borderRadius: 100, background: '#EDE9E3' }}>
            <div style={{ height: 6, borderRadius: 100, background: '#5258ED', width: `${distribution.loadPercent}%` }} />
          </div>
          <span style={{ fontSize: 12, fontWeight: 400, color: '#A09890' }}>{distribution.headroomKw} kW headroom available</span>
        </div>

        {/* Stat chips row */}
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{
            flex: 1, background: '#E8EDFF', borderRadius: 12, padding: '12px 8px',
            display: 'flex', flexDirection: 'column', alignItems: 'center',
          }}>
            <span style={{ fontSize: 20, fontWeight: 700, color: '#5258ED' }}>{landlord.unitCount}</span>
            <span style={{ fontSize: 11, fontWeight: 500, color: '#5258ED' }}>Total units</span>
          </div>
          <div style={{
            flex: 1, background: '#E8F5EE', borderRadius: 12, padding: '12px 8px',
            display: 'flex', flexDirection: 'column', alignItems: 'center',
          }}>
            <span style={{ fontSize: 20, fontWeight: 700, color: '#067034' }}>{distribution.activeCount}</span>
            <span style={{ fontSize: 11, fontWeight: 500, color: '#067034' }}>Active</span>
          </div>
          <div style={{
            flex: 1, background: '#FCEEF1', borderRadius: 12, padding: '12px 8px',
            display: 'flex', flexDirection: 'column', alignItems: 'center',
          }}>
            <span style={{ fontSize: 20, fontWeight: 700, color: '#B50027' }}>{distribution.disconnectedCount}</span>
            <span style={{ fontSize: 11, fontWeight: 500, color: '#B50027' }}>Inactive</span>
          </div>
        </div>
      </div>

      {/* ── Alerts Section ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: '#1A1814' }}>Needs attention</span>
          <span style={{ fontSize: 13, fontWeight: 500, color: '#5258ED', cursor: 'pointer' }}>View all</span>
        </div>

        {alerts.map((alert, i) => {
          const isDisconnected = alert.type === 'disconnected';
          const bg = isDisconnected ? '#FCEEF1' : '#FEF3C7';
          const dotColor = isDisconnected ? '#B50027' : '#D97706';

          return (
            <div
              key={i}
              style={{
                borderRadius: 12, padding: '14px 16px', background: bg,
                display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 12,
              }}
            >
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: dotColor, flexShrink: 0 }} />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#1A1814' }}>{alert.apt} · {alert.tenant}</span>
                <span style={{ fontSize: 12, fontWeight: 400, color: '#6B6860' }}>{alert.detail}</span>
              </div>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
                <path d="M6 4l4 4-4 4" stroke="#A09890" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          );
        })}
      </div>
    </div>
  );
}
