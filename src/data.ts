import type { Track, PlaylistData } from './types';

// Let's reuse existing mp3 paths since we kept the `media/` folder and `asset/` folder etc.
// The public folder should theoretically have `media/` if we move it there, but for now we will just use `/media/xxx.mp3` 
// Assuming we moved `media` into `public` or handle it with Vite.
// Let's create mock tracks. If `media/` is at root, Vite dev server might not serve it unless it's in `public`. 
// We will move `media` into `public` during the polish phase. For now, refer to `/media/shape-of-you.mp3`.

export const MOCK_TRACKS: Track[] = [
  { id: '1', title: 'Shape of You', artist: 'Ed Sheeran', coverUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQsUc_Ta8jJoujVC2okyZWPMFdfXhklicI8Q&s', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c7/ba/bc/c7babc66-f598-aaa6-bcf6-307281795817/mzaf_16337361235117168274.plus.aac.p.m4a' },
  { id: '2', title: 'Blinding Lights', artist: 'The Weeknd', coverUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSn1rntKOLMKE9_w19VKaB7JzCf_RG6ErL9gA&s', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/20/09/4b/20094ba6-6b50-3c62-1539-2748f216e983/mzaf_15958908847184776502.plus.aac.p.m4a' },
  { id: '3', title: 'We Are The Champions', artist: 'Queen', coverUrl: 'https://m.media-amazon.com/images/M/MV5BNzQ1ZjlmZDktMDJhMS00ZTAyLWIwZTUtYTE2YzkzZmQwNzZkXkEyXkFqcGc@._V1_.jpg', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/05/cf/43/05cf43fa-bb4b-32dd-b8fa-2f085caadeee/mzaf_1052210815152865761.plus.aac.p.m4a' },
  { id: '4', title: 'Tum Hi Ho', artist: 'Arijit Singh', coverUrl: 'https://www.thestatesman.com/wp-content/uploads/2025/04/arijit-singh-pahalgam-attack-jpg.webp', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/44/c7/4f/44c74f0d-72dc-6143-d4d0-ba14d661ca0d/mzaf_9566898362556366703.plus.aac.p.m4a' },
  { id: '5', title: 'Pal Pal Dil Ke Paas', artist: 'Kishore Kumar', coverUrl: 'https://www.bollywoodhungama.com/wp-content/uploads/2017/10/12-Rare-aspects-of-the-genius-that-was-Kishore-Kumar.jpg', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/ad/c7/5e/adc75ea2-f542-b062-af19-5ebec7dc7c82/mzaf_638058223631481198.plus.aac.p.m4a' },
  { id: '6', title: 'Dheere Dheere Se', artist: 'Kumar Sanu', coverUrl: 'https://images.indianexpress.com/2023/03/Collage-Maker-15-Mar-2023-02-39-PM-6708.jpg', audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/cc/62/17/cc6217df-38e9-d419-dbec-32fcba7ce39b/mzaf_14725345710609658253.plus.aac.p.m4a' },
];

export const MOCK_PLAYLISTS: PlaylistData[] = [
  {
    id: 'punjabi',
    title: 'Punjabi Hits',
    description: 'Top tracks from Punjab.',
    coverUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGqZ2sPzxAic7sPYWOcFRfIEa0kh8lS5u1Fg&s',
    tracks: [MOCK_TRACKS[0], MOCK_TRACKS[1]] // Adding random tracks for demo
  },
  {
    id: 'love',
    title: 'Love Songs',
    description: 'Romantic tracks to set the mood.',
    coverUrl: 'https://m.media-amazon.com/images/I/514e4LNOR6L._UXNaN_FMjpg_QL85_.jpg',
    tracks: [MOCK_TRACKS[3], MOCK_TRACKS[4]] 
  },
  {
    id: 'sad',
    title: 'Sad Songs',
    description: 'Melancholic tunes for deep thoughts.',
    coverUrl: 'https://im.indiatimes.in/content/2025/Jul/GwTi8FpWsAAjiVn_687df84884aa5.jpg?w=400&h=225&cc=1&webp=1&q=75',
    tracks: [MOCK_TRACKS[5], MOCK_TRACKS[3]]
  }
];

export const TRENDING_ARTISTS = [
  { name: 'Arijit Singh', img: 'https://www.thestatesman.com/wp-content/uploads/2025/04/arijit-singh-pahalgam-attack-jpg.webp' },
  { name: 'Kishore Kumar', img: 'https://www.bollywoodhungama.com/wp-content/uploads/2017/10/12-Rare-aspects-of-the-genius-that-was-Kishore-Kumar.jpg' },
  { name: 'Kumar Sanu', img: 'https://images.indianexpress.com/2023/03/Collage-Maker-15-Mar-2023-02-39-PM-6708.jpg' },
];
