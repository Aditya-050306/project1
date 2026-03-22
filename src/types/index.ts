export interface User {
  id: string;
  username: string;
  email: string;
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  audioUrl: string;
  duration?: number;
}

export interface PlaylistData {
  id: string;
  title: string;
  description: string;
  coverUrl: string;
  tracks: Track[];
}
