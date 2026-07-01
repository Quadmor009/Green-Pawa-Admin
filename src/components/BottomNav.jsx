import { useLocation, useNavigate } from 'react-router-dom';

const tabs = [
  {
    key: 'dashboard',
    label: 'Home',
    path: '/dashboard',
    // Estate Lisitng.svg (outline) / Estate Lisitng-1.svg (filled)
    icon: (active) => active ? (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path opacity="0.4" d="M20.0402 6.81774L14.2802 2.78774C12.7102 1.68774 10.3002 1.74774 8.79023 2.91774L3.78023 6.82774C2.78023 7.60774 1.99023 9.20774 1.99023 10.4677V17.3677C1.99023 19.9177 4.06023 21.9977 6.61023 21.9977H17.3902C19.9402 21.9977 22.0102 19.9277 22.0102 17.3777V10.5977C22.0102 9.24774 21.1402 7.58774 20.0402 6.81774Z" fill="#5258ED"/>
        <path d="M12 18.75C11.59 18.75 11.25 18.41 11.25 18V15C11.25 14.59 11.59 14.25 12 14.25C12.41 14.25 12.75 14.59 12.75 15V18C12.75 18.41 12.41 18.75 12 18.75Z" fill="#5258ED"/>
      </svg>
    ) : (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M9.02 2.83821L3.63 7.03821C2.73 7.73821 2 9.22821 2 10.3582V17.7682C2 20.0882 3.89 21.9882 6.21 21.9882H17.79C20.11 21.9882 22 20.0882 22 17.7782V10.4982C22 9.28821 21.19 7.73821 20.2 7.04821L14.02 2.71821C12.62 1.73821 10.37 1.78821 9.02 2.83821Z" stroke="#A09890" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 17.9922V14.9922" stroke="#A09890" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    key: 'units',
    label: 'Units',
    path: '/units',
    icon: (active) => active ? (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="8" height="8" rx="2" fill="#5258ED"/>
        <rect x="13" y="3" width="8" height="8" rx="2" fill="#5258ED"/>
        <rect x="3" y="13" width="8" height="8" rx="2" fill="#5258ED"/>
        <rect x="13" y="13" width="8" height="8" rx="2" fill="#5258ED"/>
      </svg>
    ) : (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="8" height="8" rx="2" stroke="#A09890" strokeWidth="1.5"/>
        <rect x="13" y="3" width="8" height="8" rx="2" stroke="#A09890" strokeWidth="1.5"/>
        <rect x="3" y="13" width="8" height="8" rx="2" stroke="#A09890" strokeWidth="1.5"/>
        <rect x="13" y="13" width="8" height="8" rx="2" stroke="#A09890" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    key: 'revenue',
    label: 'Revenue',
    path: '/revenue',
    // Estate Lisitng-2.svg (outline) / Estate Lisitng-3.svg (filled) — chart icon for revenue
    icon: (active) => active ? (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path opacity="0.4" d="M16.1898 2H7.81976C4.17976 2 2.00977 4.17 2.00977 7.81V16.18C2.00977 19.82 4.17976 21.99 7.81976 21.99H16.1898C19.8298 21.99 21.9998 19.82 21.9998 16.18V7.81C21.9998 4.17 19.8298 2 16.1898 2Z" fill="#5258ED"/>
        <path d="M10.1103 11.1484H7.4603C6.8303 11.1484 6.32031 11.6584 6.32031 12.2884V17.4084H10.1103V11.1484V11.1484Z" fill="#5258ED"/>
        <path opacity="0.4" d="M12.7606 6.60156H11.2406C10.6106 6.60156 10.1006 7.11158 10.1006 7.74158V17.4016H13.8906V7.74158C13.8906 7.11158 13.3906 6.60156 12.7606 6.60156Z" fill="#5258ED"/>
        <path d="M16.5504 12.8516H13.9004V17.4016H17.6904V13.9916C17.6804 13.3616 17.1704 12.8516 16.5504 12.8516Z" fill="#5258ED"/>
      </svg>
    ) : (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M10.1103 11.1484H7.4603C6.8303 11.1484 6.32031 11.6584 6.32031 12.2884V17.4084H10.1103V11.1484V11.1484Z" stroke="#A09890" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12.7616 6.60156H11.2415C10.6115 6.60156 10.1016 7.11158 10.1016 7.74158V17.4016H13.8916V7.74158C13.8916 7.11158 13.3916 6.60156 12.7616 6.60156Z" stroke="#A09890" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16.5484 12.8516H13.8984V17.4016H17.6884V13.9916C17.6784 13.3616 17.1684 12.8516 16.5484 12.8516Z" stroke="#A09890" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z" stroke="#A09890" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    key: 'account',
    label: 'Account',
    path: '/account',
    // Estate Lisitng-6.svg (outline) / Estate Lisitng-7.svg (filled)
    icon: (active) => active ? (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path opacity="0.4" d="M12 2C9.38 2 7.25 4.13 7.25 6.75C7.25 9.32 9.26 11.4 11.88 11.49C11.96 11.48 12.04 11.48 12.1 11.49C12.12 11.49 12.13 11.49 12.15 11.49C12.16 11.49 12.16 11.49 12.17 11.49C14.73 11.4 16.74 9.32 16.75 6.75C16.75 4.13 14.62 2 12 2Z" fill="#5258ED"/>
        <path d="M17.08 14.1528C14.29 12.2928 9.73996 12.2928 6.92996 14.1528C5.65996 15.0028 4.95996 16.1528 4.95996 17.3828C4.95996 18.6128 5.65996 19.7528 6.91996 20.5928C8.31996 21.5328 10.16 22.0028 12 22.0028C13.84 22.0028 15.68 21.5328 17.08 20.5928C18.34 19.7428 19.04 18.6028 19.04 17.3628C19.03 16.1328 18.34 14.9928 17.08 14.1528Z" fill="#5258ED"/>
      </svg>
    ) : (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M12.1596 10.87C12.0596 10.86 11.9396 10.86 11.8296 10.87C9.44957 10.79 7.55957 8.84 7.55957 6.44C7.55957 3.99 9.53957 2 11.9996 2C14.4496 2 16.4396 3.99 16.4396 6.44C16.4296 8.84 14.5396 10.79 12.1596 10.87Z" stroke="#A09890" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M7.15973 14.56C4.73973 16.18 4.73973 18.82 7.15973 20.43C9.90973 22.27 14.4197 22.27 17.1697 20.43C19.5897 18.81 19.5897 16.17 17.1697 14.56C14.4297 12.73 9.91973 12.73 7.15973 14.56Z" stroke="#A09890" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <nav className="bottom-nav" style={{
      background: '#FFFFFF',
      borderTop: '1px solid #E2DED7',
      padding: '8px 0 28px 0',
      display: 'flex',
      justifyContent: 'space-around',
      alignItems: 'center',
    }}>
      {tabs.map((tab) => {
        const active = isActive(tab.path);
        return (
          <button
            key={tab.key}
            onClick={() => navigate(tab.path)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              minWidth: 64,
              outline: 'none',
            }}
          >
            {tab.icon(active)}
            <span style={{
              fontSize: 11,
              fontWeight: active ? 700 : 500,
              letterSpacing: '0.02em',
              color: active ? '#5258ED' : '#A09890',
              fontFamily: 'Inter, sans-serif',
            }}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
