import { Home, Search, Library, PlusSquare, Heart } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside style={{
      gridArea: 'sidebar',
      backgroundColor: 'var(--bg-color)',
      padding: '24px 12px',
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    }}>
      <div style={{ padding: '0 12px', marginBottom: '16px' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '10px', letterSpacing: '-0.5px' }}>
          <svg viewBox="0 0 24 24" width="32" height="32" fill="none" style={{ filter: 'drop-shadow(0px 0px 8px rgba(29, 185, 84, 0.6))' }}>
            <circle cx="12" cy="12" r="10" fill="url(#grad)" />
            <path d="M8 12L16 8v8l-8-4z" fill="white" />
            <defs>
              <linearGradient id="grad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1db954" />
                <stop offset="100%" stopColor="#128c3a" />
              </linearGradient>
            </defs>
          </svg>
          BeatSpire
        </h1>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <NavLink 
          to="/" 
          style={({isActive}) => ({
            display: 'flex', alignItems: 'center', gap: '16px', padding: '8px 12px',
            color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
            fontWeight: isActive ? 700 : 600,
            textDecoration: 'none',
            transition: 'color 0.2s',
          })}
        >
          <Home size={24} /> Home
        </NavLink>
        <NavLink 
          to="/search" 
          style={({isActive}) => ({
            display: 'flex', alignItems: 'center', gap: '16px', padding: '8px 12px',
            color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
            fontWeight: isActive ? 700 : 600,
            textDecoration: 'none',
          })}
        >
          <Search size={24} /> Search
        </NavLink>
        <NavLink 
          to="/playlist/punjabi"
          style={({isActive}) => ({
            display: 'flex', alignItems: 'center', gap: '16px', padding: '8px 12px',
            color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: 600, textDecoration: 'none'
          })}
        >
          <Library size={24} /> Your Library
        </NavLink>
      </nav>

      <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{
            display: 'flex', alignItems: 'center', gap: '16px', padding: '8px 12px',
            color: 'var(--text-secondary)', fontWeight: 600, cursor: 'pointer', transition: 'color 0.2s'
          }}
          onClick={() => alert("Mock: Playlist Created!")}
          onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
          onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
        >
          <PlusSquare size={24} /> Create Playlist
        </div>
        <NavLink 
          to="/playlist/love"
          style={({isActive}) => ({
            display: 'flex', alignItems: 'center', gap: '16px', padding: '8px 12px',
            color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: 600, textDecoration: 'none', transition: 'color 0.2s'
          })}
        >
          <Heart size={24} color="var(--text-secondary)" fill="var(--text-secondary)" style={{ background: 'linear-gradient(135deg, #450af5, #c4efd9)', padding: '4px', borderRadius: '4px', color: 'white' }} /> 
          Liked Songs
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;
