export interface ShowImage {
  medium: string | null;
  original: string | null;
}

export interface ShowRating {
  average: number | null;
}

export interface Show {
  id: number;
  name: string;
  language: string | null;
  genres: string[];
  rating: ShowRating | null;
  runtime: number | null;
  averageRuntime: number | null;
  status: string | null;
  premiered: string | null;
  officialSite: string | null;
  image: ShowImage | null;
  summary: string | null;
}
