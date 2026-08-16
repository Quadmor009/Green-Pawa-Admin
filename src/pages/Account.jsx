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
          width: 64,
          height: 28,
          borderRadius: 100,
          background: value ? 'var(--indigo)' : '#D7D7D9',
          border: 'none',
          cursor: 'pointer',
          position: 'relative',
          transition: 'background 0.2s ease',
          flexShrink: 0,
          padding: 0,
        }}
        aria-label="Toggle"
      >
        <div style={{
          width: 36,
          height: 24,
          borderRadius: 100,
          background: '#fff',
          position: 'absolute',
          top: 2,
          left: value ? 26 : 2,
          transition: 'left 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        }} />
      </button>
    );
  }

  return (
    <div className="page-content">
      {/* Header */}
      <div style={{ padding: '12px 0 0' }}>
        <span style={{ fontSize: 24, fontWeight: 800, color: '#1C1820', letterSpacing: '-0.01em' }}>Account</span>
      </div>

      {/* Profile */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0' }}>
        <img src="/panda.svg" alt="Avatar" style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
        <div>
          <div style={{ fontSize: 16, fontWeight: 600, color: '#1C1820' }}>Estate Manager</div>
          <div style={{ fontSize: 13, fontWeight: 400, color: '#5A5563' }}>{landlord.estate} · {landlord.unitCount} units</div>
        </div>
      </div>

      {/* ESTATE SETTINGS */}
      <div>
        <div style={{ fontSize: 11, fontWeight: 600, color: '#8A8493', letterSpacing: '0.1em', marginTop: 12, marginBottom: 12 }}>ESTATE SETTINGS</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', cursor: 'pointer' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5A5563" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" /><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M16.36 16.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M16.36 7.64l1.42-1.42" />
            </svg>
            <div>
              <div style={{ fontSize: 15, fontWeight: 500, color: '#1C1820' }}>Energy rate</div>
              <div style={{ fontSize: 12, fontWeight: 400, color: '#5A5563' }}>₦85 per kWh</div>
            </div>
          </div>
          <span style={{ fontSize: 18, color: '#8A8493' }}>›</span>
        </div>
        <div style={{ height: 2, background: 'var(--border)' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', cursor: 'pointer' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5A5563" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" />
            </svg>
            <div>
              <div style={{ fontSize: 15, fontWeight: 500, color: '#1C1820' }}>Max balance</div>
              <div style={{ fontSize: 12, fontWeight: 400, color: '#5A5563' }}>200 kWh per unit</div>
            </div>
          </div>
          <span style={{ fontSize: 18, color: '#8A8493' }}>›</span>
        </div>
      </div>

      {/* NOTIFICATIONS */}
      <div>
        <div style={{ fontSize: 11, fontWeight: 600, color: '#8A8493', letterSpacing: '0.1em', marginTop: 16, marginBottom: 12 }}>NOTIFICATIONS</div>
        {[
          { label: 'Low balance alerts', desc: 'When tenants drop below 20%', value: lowBalanceAlert, set: setLowBalanceAlert },
          { label: 'Disconnection alerts', desc: 'When a unit runs out of credit', value: disconnectionAlert, set: setDisconnectionAlert },
          { label: 'Payment notifications', desc: 'When a tenant tops up', value: paymentNotification, set: setPaymentNotification },
        ].map((item, i, arr) => (
          <div key={item.label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0' }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: '#1C1820' }}>{item.label}</div>
                <div style={{ fontSize: 12, fontWeight: 400, color: '#5A5563', marginTop: 2 }}>{item.desc}</div>
              </div>
              <Toggle value={item.value} onChange={() => item.set(!item.value)} />
            </div>
            {i < arr.length - 1 && <div style={{ height: 2, background: 'var(--border)' }} />}
          </div>
        ))}
      </div>

      {/* SUPPORT */}
      <div>
        <div style={{ fontSize: 11, fontWeight: 600, color: '#8A8493', letterSpacing: '0.1em', marginTop: 16, marginBottom: 12 }}>SUPPORT</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', cursor: 'pointer' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M8.5 19H8c-4 0-6-1-6-6V8c0-4 2-6 6-6h8c4 0 6 2 6 6v5c0 4-2 6-6 6h-.5c-.31 0-.61.15-.8.4l-1.5 2c-.66.88-1.74.88-2.4 0l-1.5-2c-.16-.22-.53-.4-.8-.4Z" stroke="#5A5563" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M7 8h10M7 13h6" stroke="#5A5563" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span style={{ fontSize: 15, fontWeight: 500, color: '#1C1820' }}>Contact Pawa support</span>
          </div>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M8.91 19.92 15.43 13.4c.77-.77.77-2.03 0-2.8L8.91 4.08" stroke="#8A8493" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div style={{ height: 2, background: 'var(--border)' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', cursor: 'pointer' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M17 18.43h-4l-4.45 2.96c-.66.44-1.55-.03-1.55-.83v-2.13C4 18.43 2 16.43 2 13.43V7.43c0-3 2-5 5-5h10c3 0 5 2 5 5v6c0 3-2 5-5 5Z" stroke="#5A5563" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M12 11.36v-.21c0-.68.42-1.04.84-1.32.41-.27.82-.63.82-1.29A1.66 1.66 0 0 0 12 6.88a1.66 1.66 0 0 0-1.66 1.66" stroke="#5A5563" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M11.995 13.75h.01" stroke="#5A5563" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span style={{ fontSize: 15, fontWeight: 500, color: '#1C1820' }}>Help & FAQ</span>
          </div>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M13 11 21.2 2.8" stroke="#8A8493" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M22 6.8V2h-4.8" stroke="#8A8493" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M11 2H9C4 2 2 4 2 9v6c0 5 2 7 7 7h6c5 0 7-2 7-7v-2" stroke="#8A8493" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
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
