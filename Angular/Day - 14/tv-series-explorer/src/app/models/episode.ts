export interface EpisodeImage {
  medium: string | null;
  original: string | null;
}

export interface Episode {
  id: number;
  name: string;
  season: number;
  number: number | null;
  runtime: number | null;
  airdate: string | null;
  summary: string | null;
  image: EpisodeImage | null;
}
