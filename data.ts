import { Show, ScheduleEntry, Episode } from './types';

const generateEpisodes = (numEpisodes: number, seasons: number): Episode[] => {
    const episodes: Episode[] = [];
    const epsPerSeason = Math.ceil(numEpisodes / seasons);
    for (let i = 1; i <= numEpisodes; i++) {
        const season = Math.ceil(i / epsPerSeason) || 1;
        episodes.push({
            id: 1000 + i,
            season: season,
            episodeNumber: i,
            title: `The Journey Begins - Part ${i}`,
            runtime: 24,
            releaseDate: `2024-01-${i < 10 ? '0' : ''}${i}`,
            hasSubtitles: true,
        });
    }
    return episodes;
};

export const shows: Show[] = [];

export const genres: string[] = ["Action", "Adventure", "Fantasy", "Romance", "Comedy", "Cultivation", "Esports", "Sci-Fi", "School", "Supernatural", "Drama", "Wuxia"];

export const schedule: ScheduleEntry[] = [];

export const featuredShows: number[] = [];

export const continueWatching: { showId: number; episodeNumber: number; totalEpisodes: number }[] = [];