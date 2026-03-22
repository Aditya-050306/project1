import { MOCK_TRACKS, MOCK_PLAYLISTS, TRENDING_ARTISTS } from '../data';
import { usePlayer } from '../context/PlayerContext';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';

const Home = () => {
  const { playTrack } = usePlayer();

  return (
    <div style={{ padding: '24px 0', display: 'flex', flexDirection: 'column', gap: '40px' }} className="animate-slide-up">
      
      {/* Featured Songs (Tracks) */}
      <section>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '20px' }}>Featured Songs</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '24px' }}>
          {MOCK_TRACKS.slice(0, 3).map((track) => (
            <div 
              key={track.id} 
              className="glass-panel"
              style={{
                padding: '16px', borderRadius: '8px', cursor: 'pointer',
                transition: 'background 0.3s ease', position: 'relative', overflow: 'hidden'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'var(--panel-active)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'var(--panel-bg)'}
              onClick={() => playTrack(track, MOCK_TRACKS)}
            >
              <img src={track.coverUrl} alt={track.title} style={{ width: '100%', aspectRatio: '1', borderRadius: '4px', objectFit: 'cover', marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1rem', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{track.title}</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{track.artist}</p>
              
              {/* Play Button Overlay */}
              <div 
                style={{
                  position: 'absolute', bottom: '80px', right: '24px',
                  width: '48px', height: '48px', borderRadius: '50%',
                  backgroundColor: 'var(--accent-color)', color: 'black',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  opacity: 0, transform: 'translateY(8px)', transition: 'all 0.3s ease',
                  boxShadow: '0 8px 8px rgba(0,0,0,0.3)'
                }}
                className="play-btn-overlay"
              >
                <Play fill="black" style={{ marginLeft: '4px' }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories / Playlists */}
      <section>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '20px' }}>Categories</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '24px' }}>
          {MOCK_PLAYLISTS.map((playlist) => (
            <Link to={`/playlist/${playlist.id}`} key={playlist.id} style={{ textDecoration: 'none' }}>
              <div 
                style={{
                  padding: '16px', borderRadius: '8px', backgroundColor: 'var(--panel-bg)', transition: 'background 0.3s ease', cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--panel-active)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--panel-bg)'}
              >
                <img src={playlist.coverUrl} alt={playlist.title} style={{ width: '100%', aspectRatio: '1', borderRadius: '4px', objectFit: 'cover', marginBottom: '16px' }} />
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>{playlist.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{playlist.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Artists */}
      <section>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '20px' }}>Popular Artists</h2>
        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
          {TRENDING_ARTISTS.map((artist, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', width: '160px', cursor: 'pointer' }}>
              <img src={artist.img} alt={artist.name} style={{ width: '160px', height: '160px', borderRadius: '50%', objectFit: 'cover', boxShadow: '0 8px 24px rgba(0,0,0,0.5)' }} />
              <span style={{ fontWeight: 700 }}>{artist.name}</span>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Artist</span>
            </div>
          ))}
        </div>
      </section>

      {/* Add some global styles for hover effects in this component usually handled in CSS but inline mapping here requires a small style trick */}
      <style>{`
        .glass-panel:hover .play-btn-overlay {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </div>
  );
};

export default Home;
