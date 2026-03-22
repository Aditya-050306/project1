import { Play, Pause, SkipBack, SkipForward, Volume2, Mic2, MonitorSpeaker, Repeat, Shuffle } from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';

const Player = () => {
  const { currentTrack, isPlaying, progress, duration, togglePlayPause, playNext, playPrev, volume, setVolumeLevel } = usePlayer();

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  const progressPercent = duration > 0 ? (progress / duration) * 100 : 0;

  if (!currentTrack) {
    return null; // Don't show player if nothing is loaded, or show an empty state. Let's show empty state to match Spotify
  }

  return (
    <footer style={{
      gridArea: 'player',
      backgroundColor: '#181818',
      borderTop: '1px solid #282828',
      padding: '0 16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 'var(--player-height)'
    }}>
      {/* Track Info */}
      <div style={{ width: '30%', minWidth: '180px', display: 'flex', alignItems: 'center', gap: '14px' }}>
        {currentTrack && (
          <>
            <img 
              src={currentTrack.coverUrl} 
              alt={currentTrack.title} 
              className={isPlaying ? "animate-spin-slow" : ""}
              style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #282828' }} 
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', maxWidth: '150px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{currentTrack.title}</span>
                {isPlaying && (
                  <div style={{ display: 'flex', gap: '2px', height: '14px', alignItems: 'flex-end' }}>
                    <div className="visualizer-bar" style={{ height: '8px' }}></div>
                    <div className="visualizer-bar" style={{ height: '12px' }}></div>
                    <div className="visualizer-bar" style={{ height: '10px' }}></div>
                    <div className="visualizer-bar" style={{ height: '14px' }}></div>
                  </div>
                )}
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{currentTrack.artist}</span>
            </div>
          </>
        )}
      </div>

      {/* Controls */}
      <div style={{ width: '40%', maxWidth: '722px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button style={{ color: 'var(--text-secondary)' }}><Shuffle size={16} /></button>
          <button onClick={playPrev} style={{ color: 'var(--text-secondary)' }}><SkipBack size={20} /></button>
          
          <button 
            onClick={togglePlayPause}
            className={isPlaying ? "animate-pulse-glow" : ""}
            style={{ 
              width: '32px', height: '32px', borderRadius: '50%', 
              backgroundColor: 'white', color: 'black', 
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transform: 'scale(1)', transition: 'transform 0.1s'
            }}
            onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
            onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
          >
            {isPlaying ? <Pause size={16} fill="black" /> : <Play size={16} fill="black" style={{ marginLeft: '2px' }} />}
          </button>
          
          <button onClick={playNext} style={{ color: 'var(--text-secondary)' }}><SkipForward size={20} /></button>
          <button style={{ color: 'var(--text-secondary)' }}><Repeat size={16} /></button>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', minWidth: '40px', textAlign: 'right' }}>
            {formatTime(progress)}
          </span>
          <div style={{ flex: 1, height: '4px', backgroundColor: '#4d4d4d', borderRadius: '2px', cursor: 'pointer', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: `${progressPercent}%`, backgroundColor: 'white', borderRadius: '2px' }} />
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', minWidth: '40px' }}>
            {formatTime(duration)}
          </span>
        </div>
      </div>

      {/* Extra Controls */}
      <div style={{ width: '30%', minWidth: '180px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '16px', color: 'var(--text-secondary)' }}>
        <Mic2 size={16} />
        <MonitorSpeaker size={16} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100px' }}>
          <Volume2 size={16} />
          <div style={{ flex: 1, height: '4px', backgroundColor: '#4d4d4d', borderRadius: '2px' }}>
            <div style={{ height: '100%', width: `${volume * 100}%`, backgroundColor: 'white', borderRadius: '2px' }} />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Player;
