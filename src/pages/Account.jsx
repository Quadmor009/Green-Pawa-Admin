import { useState } from 'react';
import { landlord } from '../data';

export default function Account() {
  const [lowBalanceAlert, setLowBalanceAlert] = useState(true);
  const [disconnectionAlert, setDisconnectionAlert] = useState(true);
  const [paymentNotification, setPaymentNotification] = useState(true);

  function Toggle({ value, onChange }) {
    return (
      <button
        onClick={onChange}
        style={{
          width: 44,
          height: 24,
          borderRadius: 100,
          background: value ? '#5258ED' : '#EDE9E3',
          border: 'none',
          cursor: 'pointer',
          position: 'relative',
          transition: 'background 0.15s ease',
          flexShrink: 0,
          padding: 2,
        }}
        aria-label="Toggle"
      >
        <div style={{
          width: 20,
          height: 20,
          borderRadius: '50%',
          background: '#fff',
          position: 'absolute',
          top: 2,
          left: value ? 22 : 2,
          transition: 'left 0.15s ease',
        }} />
      </button>
    );
  }

  return (
    <div className="page-content">
      {/* Header */}
      <div style={{ padding: '12px 0 0' }}>
        <span style={{ fontSize: 24, fontWeight: 600, color: '#1A1814', letterSpacing: '-0.01em' }}>Account</span>
      </div>

      {/* Profile */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0' }}>
        <img src="/panda.svg" alt="Avatar" style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
        <div>
          <div style={{ fontSize: 16, fontWeight: 600, color: '#1A1814' }}>Estate Manager</div>
          <div style={{ fontSize: 13, fontWeight: 400, color: '#6B6860' }}>{landlord.estate} · {landlord.unitCount} units</div>
        </div>
      </div>

      {/* ESTATE SETTINGS */}
      <div>
        <div style={{ fontSize: 11, fontWeight: 600, color: '#A09890', letterSpacing: '0.1em', marginTop: 12, marginBottom: 12 }}>ESTATE SETTINGS</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', cursor: 'pointer' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B6860" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" /><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M16.36 16.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M16.36 7.64l1.42-1.42" />
            </svg>
            <div>
              <div style={{ fontSize: 15, fontWeight: 500, color: '#1A1814' }}>Energy rate</div>
              <div style={{ fontSize: 12, fontWeight: 400, color: '#6B6860' }}>₦85 per kWh</div>
            </div>
          </div>
          <span style={{ fontSize: 18, color: '#A09890' }}>›</span>
        </div>
        <div style={{ height: 1, background: '#E2DED7' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', cursor: 'pointer' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B6860" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" />
            </svg>
            <div>
              <div style={{ fontSize: 15, fontWeight: 500, color: '#1A1814' }}>Max balance</div>
              <div style={{ fontSize: 12, fontWeight: 400, color: '#6B6860' }}>200 kWh per unit</div>
            </div>
          </div>
          <span style={{ fontSize: 18, color: '#A09890' }}>›</span>
        </div>
      </div>

      {/* NOTIFICATIONS */}
      <div>
        <div style={{ fontSize: 11, fontWeight: 600, color: '#A09890', letterSpacing: '0.1em', marginTop: 16, marginBottom: 12 }}>NOTIFICATIONS</div>
        {[
          { label: 'Low balance alerts', desc: 'When tenants drop below 20%', value: lowBalanceAlert, set: setLowBalanceAlert },
          { label: 'Disconnection alerts', desc: 'When a unit runs out of credit', value: disconnectionAlert, set: setDisconnectionAlert },
          { label: 'Payment notifications', desc: 'When a tenant tops up', value: paymentNotification, set: setPaymentNotification },
        ].map((item, i, arr) => (
          <div key={item.label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0' }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: '#1A1814' }}>{item.label}</div>
                <div style={{ fontSize: 12, fontWeight: 400, color: '#6B6860', marginTop: 2 }}>{item.desc}</div>
              </div>
              <Toggle value={item.value} onChange={() => item.set(!item.value)} />
            </div>
            {i < arr.length - 1 && <div style={{ height: 1, background: '#E2DED7' }} />}
          </div>
        ))}
      </div>

      {/* SUPPORT */}
      <div>
        <div style={{ fontSize: 11, fontWeight: 600, color: '#A09890', letterSpacing: '0.1em', marginTop: 16, marginBottom: 12 }}>SUPPORT</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', cursor: 'pointer' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B6860" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span style={{ fontSize: 15, fontWeight: 500, color: '#1A1814' }}>Contact Pawa support</span>
          </div>
          <span style={{ fontSize: 18, color: '#A09890' }}>›</span>
        </div>
        <div style={{ height: 1, background: '#E2DED7' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', cursor: 'pointer' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B6860" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            <span style={{ fontSize: 15, fontWeight: 500, color: '#1A1814' }}>Help & FAQ</span>
          </div>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A09890" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </div>
      </div>

      {/* Sign out */}
      <div style={{ padding: '12px 0 20px' }}>
        <button style={{ background: 'none', border: 'none', fontSize: 15, fontWeight: 600, color: '#B50027', cursor: 'pointer', padding: 0, minHeight: 44 }}>
          Sign out
        </button>
      </div>
    </div>
  );
}
