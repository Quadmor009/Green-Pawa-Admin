import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { units, unitUsageData } from '../data';

function StatusChip({ status }) {
  const config = {
    active: { bg: '#E8F5EE', color: '#067034', label: 'Active' },
    low: { bg: '#FEF3C7', color: '#D97706', label: 'Low' },
    off: { bg: '#FCEEF1', color: '#B50027', label: 'Off' },
    depleted: { bg: '#FEF3C7', color: '#D97706', label: 'No credit' },
  };
  const c = config[status] || config.active;

  return (
    <span style={{
      padding: '2px 8px', borderRadius: 100, background: c.bg,
      display: 'inline-flex', alignItems: 'center', gap: 4,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: c.color }} />
      <span style={{ fontSize: 11, fontWeight: 500, color: c.color }}>{c.label}</span>
    </span>
  );
}

function ArcGauge({ balanceKwh, drawKw }) {
  const maxKwh = 200;
  const percentage = Math.round((balanceKwh / maxKwh) * 100);
  const hours = drawKw > 0 ? Math.round((balanceKwh / drawKw) * 10) / 10 : null;

  const cx = 140;
  const cy = 120;
  const r = 110;
  const trackW = 18;
  const fillW = 14;
  const gap = 2;

  const [displayPct, setDisplayPct] = useState(0);
  const displayRef = useRef(0);

  useEffect(() => {
    const from = displayRef.current;
    const to = percentage;
    const duration = 900;
    const start = performance.now();
    let raf;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) ** 3;
      const next = from + (to - from) * eased;
      displayRef.current = next;
      setDisplayPct(next);
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [percentage]);

  const toRad = (deg) => (deg * Math.PI) / 180;
  const ptX = (deg) => cx + r * Math.cos(toRad(deg));
  const ptY = (deg) => cy - r * Math.sin(toRad(deg));

  const trackD = `M ${ptX(180)} ${ptY(180)} A ${r} ${r} 0 1 1 ${ptX(0)} ${ptY(0)}`;
  const fillEndDeg = 180 - displayPct * 1.8;
  const showFill = displayPct > 0.4;
  const fillD = showFill
    ? `M ${ptX(180)} ${ptY(180)} A ${r} ${r} 0 0 1 ${ptX(fillEndDeg)} ${ptY(fillEndDeg)}`
    : '';

  const fillColor =
    percentage > 40 ? '#067034' :
    percentage > 20 ? '#D58206' :
    '#B50027';

  const dotX = ptX(fillEndDeg);
  const dotY = ptY(fillEndDeg);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <div style={{ width: 280, height: 132, position: 'relative' }}>
        <svg viewBox="0 0 280 132" style={{ width: '100%', height: '100%', display: 'block' }}>
          <path d={trackD} stroke="var(--track, #F1EDEB)" strokeWidth={trackW} fill="none" strokeLinecap="round" />
          {showFill && (
            <>
              <path d={fillD} stroke={fillColor} strokeWidth={fillW} fill="none" strokeLinecap="round" />
              <circle cx={dotX} cy={dotY} r={fillW / 2 + gap} fill="#FFFFFF" />
              <circle cx={dotX} cy={dotY} r={fillW / 2} fill={fillColor} />
            </>
          )}
        </svg>

        <div style={{
          position: 'absolute', bottom: 25, left: 0, right: 0,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
        }}>
          <span style={{
            fontSize: 32, fontWeight: 700, color: fillColor,
            fontFamily: 'Nunito, sans-serif', lineHeight: 1,
          }}>
            {Math.round(displayPct)}%
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--indigo)' }}>{balanceKwh}</span>
            <span style={{ fontSize: 13, fontWeight: 400, color: '#5A5563' }}>out of</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#5A5563' }}>200 kWh</span>
          </div>
        </div>
      </div>

      <span style={{ fontSize: 14, fontWeight: 400, color: '#5A5563', textAlign: 'center' }}>
        {hours !== null ? `Approx. ${hours} hours left` : 'No active draw'}
      </span>
    </div>
  );
}

function UsageChart() {
  const maxKwh = Math.max(...unitUsageData.map(d => d.kwh));
  const containerHeight = 100;
  const totalKwh = unitUsageData.reduce((sum, d) => sum + d.kwh, 0).toFixed(1);

  return (
    <div style={{
      borderRadius: 16, padding: 20, gap: 16, background: 'var(--surface)',
      display: 'flex', flexDirection: 'column',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: '#1C1820' }}>Usage this week</span>
        <span style={{ fontSize: 12, fontWeight: 400, color: '#8A8493' }}>{totalKwh} kWh total</span>
      </div>

      <div style={{
        height: containerHeight, display: 'flex', gap: 10, padding: '0 4px',
      }}>
        {unitUsageData.map((d, i) => {
          const barHeight = (d.kwh / maxKwh) * containerHeight;
          const isActive = !!d.active;

          return (
            <div key={i} style={{
              flex: 1, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'flex-end',
            }}>
              <div
                className="load-bar-up"
                style={{
                  width: '100%',
                  height: barHeight,
                  borderRadius: '12px 12px 0 0',
                  background: 'var(--indigo)',
                  opacity: isActive ? 1 : 0.7,
                  animationDelay: `${i * 0.08}s`,
                }}
              />
              <span style={{
                fontSize: 11, fontWeight: isActive ? 600 : 400,
                color: isActive ? 'var(--indigo)' : '#8A8493', marginTop: 6,
              }}>
                {d.day}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function UnitDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const unit = units.find(u => u.id === id);

  const [powerOn, setPowerOn] = useState(unit ? unit.status !== 'off' : true);

  if (!unit) {
    return (
      <div className="page-content" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ padding: '12px 24px' }}>
          <span style={{ fontSize: 18, fontWeight: 600, color: '#1C1820' }}>Unit not found</span>
        </div>
      </div>
    );
  }

  const isLive = powerOn && unit.drawKw > 0;
  const displayStatus = powerOn ? unit.status : 'off';
  const displayDraw = isLive ? unit.drawKw : 0;

  return (
    <div className="page-content" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* ── Top bar ── */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 0',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            className="tap-zoom"
            onClick={() => navigate(-1)}
            style={{
              width: 48,
              height: 48,
              background: 'none',
              border: '1.5px solid var(--border)',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              padding: 0,
              outline: 'none',
            }}
            aria-label="Go back"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1C1820" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'translateX(-2.5px)' }}>
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <span style={{ fontSize: 18, fontWeight: 800, color: '#1C1820', letterSpacing: '-0.01em' }}>{unit.apt}</span>
        </div>
        <StatusChip status={displayStatus} />
      </div>

      {/* ── Tenant info ── */}
      <div style={{
        display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 12,
      }}>
        {/* Avatar */}
        <div style={{
          width: 40, height: 40, borderRadius: '50%', background: 'var(--indigo-light)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--indigo)' }}>
            {unit.tenant.charAt(0)}
          </span>
        </div>
        {/* Info */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: '#1C1820' }}>{unit.tenant}</span>
          <span style={{ fontSize: 12, fontWeight: 400, color: '#5A5563' }}>
            {unit.apt} · Block {unit.block} · Since Jan 2026
          </span>
        </div>
      </div>

      {/* ── Arc gauge ── */}
      <ArcGauge balanceKwh={unit.balanceKwh} drawKw={displayDraw} />

      {/* ── Current draw ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span style={{ fontSize: 12, fontWeight: 500, color: '#5A5563' }}>Current draw</span>
            <span style={{ fontSize: 20, fontWeight: 600, color: '#1C1820' }}>{displayDraw} kW</span>
          </div>
          {isLive ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <div
                className="pulse-dot"
                style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--green)' }}
              />
              <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--green)' }}>Live</span>
            </div>
          ) : (
            <span style={{ fontSize: 12, fontWeight: 500, color: '#8A8493' }}>Offline</span>
          )}
        </div>

        {/* 3-column stats */}
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 12, fontWeight: 400, color: '#8A8493' }}>Amps</span>
            <span style={{ fontSize: 14, fontWeight: 500, color: '#1C1820' }}>{isLive ? '5.2A' : '0A'}</span>
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 12, fontWeight: 400, color: '#8A8493' }}>Voltage</span>
            <span style={{ fontSize: 14, fontWeight: 500, color: '#1C1820' }}>230V</span>
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 12, fontWeight: 400, color: '#8A8493' }}>Peak today</span>
            <span style={{ fontSize: 14, fontWeight: 500, color: '#1C1820' }}>7–9 PM</span>
          </div>
        </div>
      </div>

      {/* ── Usage chart ── */}
      <UsageChart />

      {/* ── Power control section ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: '#1C1820' }}>Power control</span>

        <div style={{
          borderRadius: 16, padding: '16px 20px', background: 'var(--surface)',
          display: 'flex', flexDirection: 'row',
          justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span style={{ fontSize: 14, fontWeight: 500, color: '#1C1820' }}>Unit power supply</span>
            <span style={{ fontSize: 12, fontWeight: 400, color: '#5A5563' }}>
              {powerOn ? 'Currently connected and drawing power' : 'Power supply is disconnected'}
            </span>
          </div>
          {/* Toggle */}
          <div
            onClick={() => setPowerOn(!powerOn)}
            style={{
              width: 64,
              height: 28,
              borderRadius: 100,
              padding: 0,
              cursor: 'pointer',
              background: powerOn ? 'var(--indigo)' : '#D7D7D9',
              position: 'relative',
              transition: 'background 0.2s ease',
              flexShrink: 0,
            }}
          >
            <div style={{
              width: 36,
              height: 24,
              borderRadius: 100,
              background: '#FFFFFF',
              position: 'absolute',
              top: 2,
              left: powerOn ? 26 : 2,
              transition: 'left 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
            }} />
          </div>
        </div>

        <div style={{
          borderRadius: 16, padding: '16px 20px', background: 'var(--surface)',
          display: 'flex', flexDirection: 'row',
          justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span style={{ fontSize: 14, fontWeight: 500, color: '#1C1820' }}>Rate</span>
            <span style={{ fontSize: 12, fontWeight: 400, color: '#5A5563' }}>Standard estate rate</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: '#1C1820' }}>₦85/kWh</span>
            <span style={{ fontSize: 18, color: '#8A8493', lineHeight: 1 }}>›</span>
          </div>
        </div>
      </div>
    </div>
  );
}
