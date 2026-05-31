import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, Wallet, User as UserIcon } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav style={styles.nav}>
      <div className="container" style={styles.navContainer}>
        <div style={styles.logoGroup}>
          <div style={styles.iconBg}>
            <Wallet size={20} color="#fff" />
          </div>
          <span style={styles.logoText}>Smart Expense Tracker</span>
        </div>

        {user && (
          <div style={styles.userProfile}>
            <div style={styles.profileBadge}>
              <UserIcon size={16} color="var(--text-secondary)" />
              <span style={styles.username}>{user.name}</span>
            </div>
            <button onClick={logout} className="btn btn-secondary" style={styles.logoutBtn}>
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    background: 'rgba(10, 11, 16, 0.7)',
    backdropFilter: 'blur(16px)',
    borderBottom: '1px solid var(--border-color)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    height: '70px',
    display: 'flex',
    alignItems: 'center'
  },
  navContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%'
  },
  logoGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  iconBg: {
    background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
    width: '36px',
    height: '36px',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 10px var(--primary-glow)'
  },
  logoText: {
    fontSize: '1.25rem',
    fontWeight: '700',
    letterSpacing: '-0.025em',
    background: 'linear-gradient(135deg, #fff 40%, var(--text-secondary))',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  userProfile: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
  },
  profileBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid var(--border-color)',
    padding: '6px 12px',
    borderRadius: '99px'
  },
  username: {
    fontSize: '0.9rem',
    fontWeight: '500',
    color: 'var(--text-primary)'
  },
  logoutBtn: {
    padding: '8px 14px',
    fontSize: '0.85rem'
  }
};
