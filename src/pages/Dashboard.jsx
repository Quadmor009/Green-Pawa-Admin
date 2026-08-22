import { landlord, solar, battery, distribution, alerts } from '../data';

export default function Dashboard() {
  const batteryColor =
    battery.percent > 40 ? 'var(--green)' :
    battery.percent > 20 ? 'var(--amber)' :
    'var(--red)';

  return (
    <div className="page-content" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* ── Top bar ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
          <img
            src="/panda.svg"
            alt=""
            style={{
              width: 48,
              height: 48,
              borderRadius: '50%',
              objectFit: 'cover',
              flexShrink: 0,
            }}
          />
          <div style={{ minWidth: 0 }}>
            <div style={{
              fontSize: 15,
              fontWeight: 600,
              color: 'var(--text-primary)',
              lineHeight: 1.3,
            }}>
              {landlord.estate}
            </div>
            <div style={{
              fontSize: 12,
              fontWeight: 400,
              color: 'var(--text-secondary)',
              lineHeight: 1.3,
              marginTop: 2,
            }}>
              Apt 1A · {landlord.unitCount} units
            </div>
          </div>
        </div>
        <button
          className="tap-zoom"
          aria-label="Notifications"
          style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            background: 'none',
            border: '1.5px solid var(--border)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            padding: 0,
            outline: 'none',
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ width: 24, height: 24, flexShrink: 0 }}>
            <path
              d="M12.02 2.91C8.71 2.91 6.02 5.6 6.02 8.91V11.8c0 .61-.26 1.54-.57 2.06L4.3 15.77c-.71 1.18-.22 2.49 1.08 2.93 4.31 1.44 8.96 1.44 13.27 0 1.21-.4 1.74-1.83 1.08-2.93l-1.15-1.91c-.3-.52-.56-1.45-.56-2.06V8.91c0-3.31-2.69-6-6-6Z"
              stroke="#5A5563"
              strokeWidth="1.5"
              strokeMiterlimit="10"
              strokeLinecap="round"
            />
            <path
              d="M13.87 3.2C13.56 3.11 13.24 3.04 12.91 3 11.94 2.88 11.01 2.95 10.14 3.2C10.39 2.57 11.01 2.13 11.74 2.13H12.26C13 2.13 13.62 2.57 13.87 3.2Z"
              stroke="#5A5563"
              strokeWidth="1.5"
              strokeMiterlimit="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M15.02 19.06C15.02 20.71 13.67 22.06 12.02 22.06C11.2 22.06 10.44 21.72 9.9 21.18C9.36 20.64 9.02 19.88 9.02 19.06"
              stroke="#5A5563"
              strokeWidth="1.5"
              strokeMiterlimit="10"
            />
          </svg>
        </button>
      </div>

      {/* ── Solar generation ── */}
      <div style={{
        display: 'flex', flexDirection: 'column', gap: 16,
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="5" stroke="#D58206" strokeWidth="2"/>
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="#D58206" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span style={{ fontSize: 14, fontWeight: 600, color: '#1C1820' }}>Solar generation</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div
              className="pulse-dot"
              style={{ width: 6, height: 6, borderRadius: '50%', background: '#067034' }}
            />
            <span style={{ fontSize: 12, fontWeight: 500, color: '#067034' }}>Generating</span>
          </div>
        </div>

        {/* Metrics row */}
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 12, fontWeight: 400, color: '#5A5563' }}>Current output</span>
            <span style={{ fontSize: 24, fontWeight: 700, color: '#1C1820', letterSpacing: '-0.01em' }}>{solar.currentOutputKw} kW</span>
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 12, fontWeight: 400, color: '#5A5563' }}>Today's generation</span>
            <span style={{ fontSize: 24, fontWeight: 700, color: '#1C1820', letterSpacing: '-0.01em' }}>{solar.todayGenerationKwh} kWh</span>
          </div>
        </div>
      </div>

      {/* ── Battery usage ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: '#1C1820' }}>Battery usage</span>
          <span style={{
            padding: '4px 8px',
            borderRadius: 100,
            background: '#E8F5EE',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            flexShrink: 0,
          }}>
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M5 8V2M2 5l3-3 3 3" stroke="#067034" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span style={{ fontSize: 11, fontWeight: 600, color: '#067034' }}>Charging</span>
          </span>
        </div>

        <div style={{
          background: 'var(--surface)',
          border: 'none',
          borderRadius: 16,
          padding: '20px',
        }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flex: 1, minWidth: 0 }}>
            <div style={{ width: 48, height: 64, flexShrink: 0 }}>
              <div style={{
                width: 18, height: 8, borderRadius: '4px 4px 0 0',
                background: batteryColor, margin: '0 auto',
              }} />
              <div style={{
                width: 48, height: 56, borderRadius: 8,
                border: `3px solid ${batteryColor}`,
                padding: 5,
                display: 'flex', flexDirection: 'column-reverse',
                gap: 3,
              }}>
                <div className="battery-bar" style={{ background: batteryColor }} />
                <div className="battery-bar" style={{ background: batteryColor }} />
                <div className="battery-bar" style={{ background: batteryColor }} />
                <div className="battery-bar-charge" style={{ background: batteryColor }} />
              </div>
            </div>
            <span style={{ fontSize: 56, fontWeight: 800, color: batteryColor, letterSpacing: '-0.03em', lineHeight: 1 }}>
              {battery.percent}%
            </span>
          </div>

          <div style={{ width: 1, alignSelf: 'stretch', background: 'var(--surface-muted)', margin: '0 24px 0 16px' }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flexShrink: 0 }}>
            {[
              { value: landlord.unitCount, label: 'Units', color: '#1C1820' },
              { value: distribution.activeCount, label: 'Active', color: '#067034' },
              { value: distribution.disconnectedCount, label: 'Off', color: '#B50027' },
            ].map((stat) => (
              <div key={stat.label} style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                <span style={{ fontSize: 18, fontWeight: 700, color: stat.color, letterSpacing: '-0.02em', lineHeight: 1, minWidth: 16 }}>
                  {stat.value}
                </span>
                <span style={{ fontSize: 12, fontWeight: 500, color: '#8A8493' }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>

      {/* ── Distribution Section ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: '#1C1820' }}>Distribution</span>

        <div style={{
          background: 'var(--surface)', border: 'none', borderRadius: 16,
          padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 10,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, fontWeight: 500, color: '#5A5563' }}>Total load</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#1C1820' }}>{distribution.totalLoadKw} kW of {distribution.totalCapacityKw} kW</span>
          </div>
          <div style={{ height: 6, borderRadius: 100, background: 'var(--surface-muted)' }}>
            <div
              className="load-bar"
              style={{ height: 6, borderRadius: 100, background: 'var(--indigo)', width: `${distribution.loadPercent}%`, animationDelay: '0.12s' }}
            />
          </div>
          <span style={{ fontSize: 12, fontWeight: 400, color: '#8A8493' }}>{distribution.headroomKw} kW headroom available</span>
        </div>
      </div>

      <div style={{
        height: 2,
        background: 'var(--border)',
        margin: '8px -24px 0',
        width: 'calc(100% + 48px)',
      }} />

      {/* ── Alerts Section ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: '#1C1820' }}>Needs attention</span>
          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--indigo)', cursor: 'pointer' }}>View all</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {alerts.map((alert, i) => {
            const isDisconnected = alert.type === 'disconnected';
            const dotColor = isDisconnected ? '#B50027' : '#D97706';

            return (
              <div
                key={i}
                style={{
                  padding: '10px 0',
                  background: 'transparent',
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: dotColor, flexShrink: 0 }} />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#1C1820' }}>{alert.apt} · {alert.tenant}</span>
                  <span style={{ fontSize: 12, fontWeight: 400, color: '#5A5563' }}>{alert.detail}</span>
                </div>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
                  <path d="M6 4l4 4-4 4" stroke="#8A8493" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
