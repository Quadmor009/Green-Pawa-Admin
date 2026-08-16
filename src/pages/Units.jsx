import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { units } from '../data';

function initials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

function PhotoCircle({ unit }) {
  if (unit.isLandlord) {
    return (
      <img
        src="/panda.svg"
        alt=""
        style={{
          width: 40,
          height: 40,
          borderRadius: '50%',
          objectFit: 'cover',
          flexShrink: 0,
          background: 'var(--indigo-light)',
        }}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      style={{
        width: 40,
        height: 40,
        borderRadius: '50%',
        background: 'var(--indigo-light)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--indigo)', letterSpacing: '0.02em' }}>
        {initials(unit.tenant)}
      </span>
    </div>
  );
}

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

export default function Units() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const visible = units.filter((u) => {
    if (!q) return true;
    return (
      u.apt.toLowerCase().includes(q) ||
      u.tenant.toLowerCase().includes(q) ||
      u.status.toLowerCase().includes(q)
    );
  });

  const blockA = visible.filter(u => u.block === 'A');
  const blockB = visible.filter(u => u.block === 'B');

  const renderBlock = (label, blockUnits) => (
    <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {/* Block header */}
      <span style={{
        fontSize: 12, fontWeight: 600, color: '#5A5563',
        textTransform: 'uppercase', letterSpacing: '0.02em',
      }}>
        {label}
      </span>

      {/* Unit rows */}
      {blockUnits.map(unit => (
        <div
          key={unit.id}
          onClick={() => navigate(`/units/${unit.id}`)}
          style={{
            padding: '12px 0', gap: 12,
            display: 'flex', flexDirection: 'row', alignItems: 'center',
            background: 'transparent', border: 'none', cursor: 'pointer',
          }}
        >
          <PhotoCircle unit={unit} />

          {/* Left column */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: '#1C1820' }}>{unit.apt}</span>
              <StatusChip status={unit.status} />
            </div>
            <span style={{ fontSize: 12, fontWeight: 400, color: unit.id === '1a' ? 'var(--indigo)' : '#5A5563' }}>
              {unit.id === '1a' ? 'Your unit' : unit.tenant}
            </span>
          </div>

          {/* Right column */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 2 }}>
            <span style={{
              fontSize: 14, fontWeight: 600,
              color: unit.balanceKwh === 0 ? '#B50027' : '#1C1820',
            }}>
              {unit.balanceKwh} kWh
            </span>
            <span style={{ fontSize: 11, fontWeight: 400, color: '#8A8493' }}>
              {unit.drawKw === 0 ? 'No draw' : `${unit.drawKw} kW draw`}
            </span>
          </div>

          {/* Chevron */}
          <span style={{ fontSize: 18, color: '#8A8493', lineHeight: 1 }}>›</span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="page-content" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Top bar */}
      <div style={{ padding: '4px 0' }}>
        <span style={{ fontSize: 24, fontWeight: 800, color: '#1C1820', letterSpacing: '-0.01em' }}>
          Units
        </span>
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        height: 48,
        padding: '0 16px',
        borderRadius: 16,
        background: 'var(--surface)',
      }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M11.5 21a9.5 9.5 0 1 0 0-19 9.5 9.5 0 0 0 0 19Z"
            stroke="#8A8493"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M22 22 20 20"
            stroke="#8A8493"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search units"
          style={{
            flex: 1,
            border: 'none',
            outline: 'none',
            background: 'transparent',
            fontSize: 15,
            fontWeight: 400,
            color: '#1C1820',
            fontFamily: 'Nunito, sans-serif',
          }}
        />
      </div>

      {blockA.length > 0 && renderBlock('Block A', blockA)}
      {blockB.length > 0 && renderBlock('Block B', blockB)}
    </div>
  );
}
