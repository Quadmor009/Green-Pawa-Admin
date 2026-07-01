import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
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

  let fillColor = '#067034';
  if (percentage < 20) fillColor = '#B50027';
  else if (percentage <= 40) fillColor = '#D58206';

  // SVG arc math: semicircle from left to right (180 degrees)
  const cx = 140;
  const cy = 120;
  const r = 110;

  // Full track: semicircle from left (30,120) to right (250,120)
  const trackD = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;

  // Fill arc: proportion of 180 degrees
  const fillAngle = (percentage / 100) * Math.PI; // radians, 0 to PI
  const fillX = cx - r * Math.cos(fillAngle);
  const fillY = cy - r * Math.sin(fillAngle);
  const largeArc = 0; // always 0 since max is 180 degrees (half circle)
  const fillD = `M ${cx - r} ${cy} A ${r} ${r} 0 ${largeArc} 1 ${fillX} ${fillY}`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <div style={{ width: 280, height: 132, position: 'relative' }}>
        <svg width="280" height="132" viewBox="0 0 280 132">
          {/* Track */}
          <path d={trackD} fill="none" stroke="#E2DED7" strokeWidth="14" strokeLinecap="round" />
          {/* Fill */}
          {percentage > 0 && (
            <path d={fillD} fill="none" stroke={fillColor} strokeWidth="14" strokeLinecap="round" />
          )}
          {/* Endpoint dot */}
          {percentage > 0 && (
            <circle cx={fillX} cy={fillY} r="3" fill={fillColor} />
          )}
        </svg>

        {/* Center text */}
        <div style={{
          position: 'absolute', bottom: 25, left: 0, right: 0,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
        }}>
          <span style={{ fontSize: 32, fontWeight: 700, color: fillColor }}>{percentage}%</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#5258ED' }}>{balanceKwh}</span>
            <span style={{ fontSize: 13, fontWeight: 400, color: '#6B6860' }}>out of</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#6B6860' }}>200 kWh</span>
          </div>
        </div>
      </div>

      {/* Hours remaining */}
      <span style={{ fontSize: 14, fontWeight: 400, color: '#6B6860', textAlign: 'center' }}>
        {hours !== null ? `Approx. ${hours} hours remaining` : 'No active draw'}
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
      borderRadius: 16, padding: 20, gap: 16, background: '#FFFFFF',
      border: '1px solid #E2DED7', display: 'flex', flexDirection: 'column',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: '#1A1814' }}>Usage this week</span>
        <span style={{ fontSize: 12, fontWeight: 400, color: '#A09890' }}>{totalKwh} kWh total</span>
      </div>

      {/* Bars */}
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
              <div style={{
                width: '100%', height: barHeight, borderRadius: '4px 4px 0 0',
                background: '#5258ED', opacity: isActive ? 1 : 0.7,
              }} />
              <span style={{
                fontSize: 11, fontWeight: isActive ? 600 : 400,
                color: isActive ? '#5258ED' : '#A09890', marginTop: 6,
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
          <span style={{ fontSize: 18, fontWeight: 600, color: '#1A1814' }}>Unit not found</span>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* ── Top bar ── */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 0',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            onClick={() => navigate(-1)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, display: 'flex', alignItems: 'center' }}
            aria-label="Go back"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A1814" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <span style={{ fontSize: 18, fontWeight: 600, color: '#1A1814' }}>{unit.apt}</span>
        </div>
        <StatusChip status={unit.status} />
      </div>

      {/* ── Tenant info card ── */}
      <div style={{
        borderRadius: 12, padding: '14px 16px', gap: 12,
        display: 'flex', flexDirection: 'row', alignItems: 'center',
        background: '#FFFFFF', border: '1px solid #E2DED7',
      }}>
        {/* Avatar */}
        <div style={{
          width: 40, height: 40, borderRadius: '50%', background: '#E8EDFF',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <span style={{ fontSize: 16, fontWeight: 600, color: '#5258ED' }}>
            {unit.tenant.charAt(0)}
          </span>
        </div>
        {/* Info */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: '#1A1814' }}>{unit.tenant}</span>
          <span style={{ fontSize: 12, fontWeight: 400, color: '#6B6860' }}>
            {unit.apt} · Block {unit.block} · Since Jan 2026
          </span>
        </div>
      </div>

      {/* ── Arc gauge ── */}
      <ArcGauge balanceKwh={unit.balanceKwh} drawKw={unit.drawKw} />

      {/* ── Current draw card ── */}
      <div style={{
        borderRadius: 16, padding: '16px 20px', gap: 12, background: '#FFFFFF',
        border: '1px solid #E2DED7', display: 'flex', flexDirection: 'column',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span style={{ fontSize: 12, fontWeight: 500, color: '#6B6860' }}>Current draw</span>
            <span style={{ fontSize: 20, fontWeight: 600, color: '#1A1814' }}>{unit.drawKw} kW</span>
          </div>
          {unit.drawKw > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#5258ED' }} />
              <span style={{ fontSize: 12, fontWeight: 500, color: '#5258ED' }}>Live</span>
            </div>
          )}
        </div>

        {/* 3-column stats */}
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 12, fontWeight: 400, color: '#A09890' }}>Amps</span>
            <span style={{ fontSize: 14, fontWeight: 500, color: '#1A1814' }}>5.2A</span>
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 12, fontWeight: 400, color: '#A09890' }}>Voltage</span>
            <span style={{ fontSize: 14, fontWeight: 500, color: '#1A1814' }}>230V</span>
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 12, fontWeight: 400, color: '#A09890' }}>Peak today</span>
            <span style={{ fontSize: 14, fontWeight: 500, color: '#1A1814' }}>7–9 PM</span>
          </div>
        </div>
      </div>

      {/* ── Usage chart ── */}
      <UsageChart />

      {/* ── Power control section ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: '#1A1814' }}>Power control</span>

        {/* Toggle card */}
        <div style={{
          borderRadius: 16, padding: '16px 20px', background: '#FFFFFF',
          border: '1px solid #E2DED7', display: 'flex', flexDirection: 'row',
          justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span style={{ fontSize: 14, fontWeight: 500, color: '#1A1814' }}>Unit power supply</span>
            <span style={{ fontSize: 12, fontWeight: 400, color: '#6B6860' }}>
              {powerOn ? 'Currently connected and drawing power' : 'Power supply is disconnected'}
            </span>
          </div>
          {/* Toggle */}
          <div
            onClick={() => setPowerOn(!powerOn)}
            style={{
              width: 44, height: 24, borderRadius: 100, padding: 2, cursor: 'pointer',
              background: powerOn ? '#5258ED' : '#E2DED7',
              display: 'flex', alignItems: 'center',
              justifyContent: powerOn ? 'flex-end' : 'flex-start',
              transition: 'background 0.2s',
              flexShrink: 0,
            }}
          >
            <div style={{
              width: 20, height: 20, borderRadius: '50%', background: '#FFFFFF',
            }} />
          </div>
        </div>

        {/* Rate card */}
        <div style={{
          borderRadius: 16, padding: '16px 20px', background: '#FFFFFF',
          border: '1px solid #E2DED7', display: 'flex', flexDirection: 'row',
          justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span style={{ fontSize: 14, fontWeight: 500, color: '#1A1814' }}>Rate</span>
            <span style={{ fontSize: 12, fontWeight: 400, color: '#6B6860' }}>Standard estate rate</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: '#1A1814' }}>₦85/kWh</span>
            <span style={{ fontSize: 18, color: '#A09890', lineHeight: 1 }}>›</span>
          </div>
        </div>
      </div>
    </div>
  );
}
