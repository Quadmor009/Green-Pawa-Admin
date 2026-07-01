import { useNavigate } from 'react-router-dom';
import { units } from '../data';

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

  const blockA = units.filter(u => u.block === 'A');
  const blockB = units.filter(u => u.block === 'B');

  const renderBlock = (label, blockUnits) => (
    <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {/* Block header */}
      <span style={{
        fontSize: 12, fontWeight: 600, color: '#6B6860',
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
            borderRadius: 12, padding: '14px 16px', gap: 12,
            display: 'flex', flexDirection: 'row', alignItems: 'center',
            background: '#FFFFFF', border: '1px solid #E2DED7', cursor: 'pointer',
          }}
        >
          {/* Left column */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: '#1A1814' }}>{unit.apt}</span>
              <StatusChip status={unit.status} />
            </div>
            <span style={{ fontSize: 12, fontWeight: 400, color: unit.id === '1a' ? '#5258ED' : '#6B6860' }}>
              {unit.id === '1a' ? 'Your unit' : unit.tenant}
            </span>
          </div>

          {/* Right column */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 2 }}>
            <span style={{
              fontSize: 14, fontWeight: 600,
              color: unit.balanceKwh === 0 ? '#B50027' : '#1A1814',
            }}>
              {unit.balanceKwh} kWh
            </span>
            <span style={{ fontSize: 11, fontWeight: 400, color: '#A09890' }}>
              {unit.drawKw === 0 ? 'No draw' : `${unit.drawKw} kW draw`}
            </span>
          </div>

          {/* Chevron */}
          <span style={{ fontSize: 18, color: '#A09890', lineHeight: 1 }}>›</span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="page-content" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Top bar */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 0',
      }}>
        <span style={{ fontSize: 24, fontWeight: 600, color: '#1A1814', letterSpacing: '-0.01em' }}>
          Units
        </span>
        <div style={{
          width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <circle cx="10.5" cy="10.5" r="7" stroke="#6B6860" strokeWidth="2" />
            <path d="M15.5 15.5L21 21" stroke="#6B6860" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      {/* Blocks */}
      {renderBlock('Block A', blockA)}
      {renderBlock('Block B', blockB)}
    </div>
  );
}
