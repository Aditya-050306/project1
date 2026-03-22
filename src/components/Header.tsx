import { ChevronLeft, ChevronRight, User as UserIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  return (
    <header style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 24px',
      position: 'sticky',
      top: 0,
      zIndex: 10,
      backgroundColor: 'rgba(18, 18, 18, 0.8)',
      backdropFilter: 'blur(10px)',
      borderTopLeftRadius: 'var(--border-radius-md)',
      borderTopRightRadius: 'var(--border-radius-md)',
    }}>
      <div style={{ display: 'flex', gap: '16px' }}>
        <button 
          onClick={() => navigate(-1)}
          style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <ChevronLeft size={20} />
        </button>
        <button 
          onClick={() => navigate(1)}
          style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.6 }}
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div>
        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ fontWeight: 600 }}>{user.username}</span>
            <button 
              onClick={logout}
              className="btn-secondary"
              style={{ padding: '8px 16px', fontSize: '0.875rem' }}
            >
              Log out
            </button>
            <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <UserIcon size={20} />
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <button 
              onClick={() => navigate('/register')}
              style={{ color: 'var(--text-secondary)', fontWeight: 700, fontSize: '1rem' }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
            >
              Sign up
            </button>
            <button 
              onClick={() => navigate('/login')}
              className="btn-primary"
            >
              Log in
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
