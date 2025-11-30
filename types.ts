export interface Episode {
  id: number;
  season: number;
  episodeNumber: number;
  title: string;
  runtime: number; // in minutes
  releaseDate: string;
  hasSubtitles: boolean;
}

export interface Show {
  id: number;
  title: string;
  posterUrl: string;
  heroUrl: string;
  year: number;
  episodes: Episode[];
  status: 'Ongoing' | 'Completed';
  rating: number;
  genres: string[];
  synopsis: string;
  tags: ('New' | 'Updated today')[];
  popularity: number; // Overall rank
  monthlyPopularity: number; // Monthly rank
  weeklyPopularity: number; // Weekly rank
}

export interface ScheduleEntry {
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  showId: number;
  episodeId: number;
  releaseTime: string; // e.g., "10:00 PM"
}

export interface User {
  uid: string;
  username: string | null;
  email: string | null;
  isPremium: boolean;
  photoURL: string | null;
}

export type AppView =
  | { name: 'onboarding' }
  | { name: 'login' }
  | { name: 'register' }
  | { name: 'home' }
  | { name: 'browse' }
  | { name: 'schedule' }
  | { name: 'downloads' }
  | { name: 'profile' }
  | { name: 'settingDetail'; settingName: string }
  | { name: 'seriesDetail'; seriesId: number }
  | { name: 'player'; seriesId: number, episodeId: number }
  | { name: 'seriesRanking' }
  | { name: 'premium' }
  | { name: 'popularityRanking' };

export interface AppContextType {
  view: AppView;
  setView: React.Dispatch<React.SetStateAction<AppView>>;
  followedShows: number[];
  toggleFollow: (showId: number) => void;
  user: User | null;
  login: (email: string, pass: string) => Promise<string | null>;
  logout: () => void;
  register: (username: string, email: string, pass: string) => Promise<string | null>;
}