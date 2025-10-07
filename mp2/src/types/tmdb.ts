export interface Movie {
    id: number;
    title:string;
    overview:string;
    poster_path:string|null;
    backdrop_path: string|null;
    release_date:string;
    vote_average:number;
    vote_count:number;
    genre_ids:number[];
    popularity:number;
    original_language:string;
    adult:boolean;
    video:boolean;
}

export interface MovieListResponse{
    page:number;
    results: Movie[];
    total_pages: number;
    total_results:number;
}

export interface Genre {
    id:number;
    name:string;
}

export interface MovieDetails extends Movie {
  genres: Genre[];
  runtime: number;
  budget: number;
  revenue: number;
  status: string;
  tagline: string;
  homepage: string;
  imdb_id: string;
  production_companies: ProductionCompany[];
  production_countries: ProductionCountry[];
  spoken_languages: SpokenLanguage[];
}

export interface ProductionCompany {
  id: number;
  name: string;
  logo_path: string | null;
  origin_country: string;
}

export interface ProductionCountry {
  iso_3166_1: string;
  name: string;
}

export interface SpokenLanguage {
  english_name: string;
  iso_639_1: string;
  name: string;
}