import { useState, useEffect } from 'react';
import { Search as SearchIcon, Play, Loader2 } from 'lucide-react';
import type { Track } from '../types';
import { usePlayer } from '../context/PlayerContext';

const Search = () => {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [results, setResults] = useState<Track[]>([]);
  const [loading, setLoading] = useState(false);
  const { playTrack } = usePlayer();

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 500);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    if (!debouncedQuery) {
      setResults([]);
      return;
    }
    
    const fetchMusic = async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(debouncedQuery)}&entity=song&limit=20`);
        const data = await res.json();
        
        const tracks: Track[] = data.results.map((t: any) => ({
          id: t.trackId.toString(),
          title: t.trackName,
          artist: t.artistName,
          coverUrl: t.artworkUrl100.replace('100x100bb', '600x600bb'), // Get high-res cover
          audioUrl: t.previewUrl,
        }));
        
        setResults(tracks);
      } catch (err) {
        console.error("Failed to fetch music", err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchMusic();
  }, [debouncedQuery]);

  return (
    <div style={{ paddingTop: '24px' }}>
      <div style={{ position: 'relative', maxWidth: '400px', marginBottom: '40px' }}>
        <SearchIcon style={{ position: 'absolute', top: '12px', left: '16px', color: 'var(--text-secondary)' }} size={20} />
        <input 
          type="search" 
          placeholder="What do you want to listen to?" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ 
            backgroundColor: '#242424', paddingLeft: '48px', paddingRight: '16px', paddingBottom: '12px', paddingTop: '12px',
            borderRadius: '500px', border: '1px solid transparent', color: 'white', width: '100%', fontSize: '0.875rem'
          }}
        />
      </div>

      {query ? (
        <section className="animate-slide-up">
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            Search Results {loading && <Loader2 size={16} className="animate-spin-slow" />}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '24px' }}>
            {results.map(track => (
              <div 
                key={track.id} 
                className="glass-panel"
                style={{
                  padding: '16px', borderRadius: '8px', cursor: 'pointer',
                  transition: 'all 0.3s ease', position: 'relative', overflow: 'hidden'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--panel-active)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--panel-bg)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                onClick={() => playTrack(track, results)}
              >
                <img src={track.coverUrl} alt={track.title} style={{ width: '100%', aspectRatio: '1', borderRadius: '4px', objectFit: 'cover', marginBottom: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.5)' }} />
                <h3 style={{ fontSize: '1rem', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{track.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{track.artist}</p>
              </div>
            ))}
            {!loading && results.length === 0 && (
              <p style={{ color: 'var(--text-secondary)' }}>No tracks found for "{query}"</p>
            )}
          </div>
        </section>
      ) : (
        <section>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '20px' }}>Browse All</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '24px' }}>
            {['Podcasts', 'Live Events', 'Made For You', 'New Releases', 'Pop', 'Hip-Hop'].map((cat, i) => (
              <div 
                key={i}
                style={{
                  padding: '16px', height: '180px', borderRadius: '8px',
                  backgroundColor: `hsl(${i * 60}, 60%, 30%)`,
                  position: 'relative', overflow: 'hidden', cursor: 'pointer'
                }}
              >
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{cat}</h3>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Search;
