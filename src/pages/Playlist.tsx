import { useParams } from 'react-router-dom';
import { MOCK_PLAYLISTS } from '../data';
import { usePlayer } from '../context/PlayerContext';
import { Play, Clock } from 'lucide-react';

const Playlist = () => {
  const { id } = useParams();
  const playlist = MOCK_PLAYLISTS.find(p => p.id === id) || MOCK_PLAYLISTS[0]; // fallback to first for demo
  const { playTrack, currentTrack, isPlaying } = usePlayer();

  if (!playlist) return <div style={{ padding: '24px' }}>Playlist not found</div>;

  return (
    <div style={{ position: 'relative' }}>
      {/* Header Gradient */}
      <div style={{
        position: 'absolute', top: 0, left: '-24px', right: '-24px', height: '340px',
        background: `linear-gradient(transparent, rgba(0,0,0,1))`,
        backgroundColor: '#1db954',
        zIndex: 0, opacity: 0.5
      }} />

      <div style={{ position: 'relative', zIndex: 1, padding: '40px 0 24px 0', display: 'flex', alignItems: 'flex-end', gap: '24px' }}>
        <img src={playlist.coverUrl} alt={playlist.title} style={{ width: '232px', height: '232px', boxShadow: '0 8px 24px rgba(0,0,0,0.5)' }} />
        <div>
          <span style={{ fontSize: '0.875rem', fontWeight: 700 }}>Playlist</span>
          <h1 style={{ fontSize: '5rem', fontWeight: 900, margin: '8px 0', lineHeight: 1 }}>{playlist.title}</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem' }}>{playlist.description}</p>
        </div>
      </div>

      <div style={{ position: 'relative', zIndex: 1, paddingTop: '24px' }}>
        <div style={{ marginBottom: '32px' }}>
          <button 
            onClick={() => playTrack(playlist.tracks[0], playlist.tracks)}
            style={{ 
              width: '56px', height: '56px', borderRadius: '50%',
              backgroundColor: 'var(--accent-color)', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}
          >
            <Play fill="black" size={24} style={{ marginLeft: '4px' }} />
          </button>
        </div>

        {/* Tracks List */}
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: '40px 1fr 100px', padding: '8px 16px', color: 'var(--text-secondary)', fontSize: '0.875rem', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '16px' }}>
            <span>#</span>
            <span>Title</span>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}><Clock size={16} /></div>
          </div>

          {playlist.tracks.map((track, i) => {
            const isPlayingThis = currentTrack?.id === track.id;
            return (
              <div 
                key={track.id}
                style={{ 
                  display: 'grid', gridTemplateColumns: '40px 1fr 100px', padding: '8px 16px', 
                  borderRadius: '4px', alignItems: 'center', cursor: 'pointer' 
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                onClick={() => playTrack(track, playlist.tracks)}
              >
                <span style={{ color: isPlayingThis ? 'var(--accent-color)' : 'var(--text-secondary)' }}>
                  {isPlayingThis && isPlaying ? <div style={{width:'10px', height:'10px', backgroundColor:'var(--accent-color)'}}/> : i + 1}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <img src={track.coverUrl} style={{ width: '40px', height: '40px' }} />
                  <div>
                    <div style={{ fontWeight: 600, color: isPlayingThis ? 'var(--accent-color)' : 'white' }}>{track.title}</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{track.artist}</div>
                  </div>
                </div>
                <div style={{ textAlign: 'right', color: 'var(--text-secondary)' }}>3:45</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Playlist;
