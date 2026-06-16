import fs from "node:fs";
import path from "node:path";

export interface Movie {
  title: string;
  director: { name: string; region: string };
  year: number;
  genre: string[];
  rating: number;
  duration: number;
  region: string[];
  summary: string;
}

interface MoviesData {
  movies: Movie[];
}

function getData(): MoviesData {
  const filePath = path.join(process.cwd(), "data", "movies.json");
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw);
}

export function getAllMovies(): Movie[] {
  return getData().movies;
}

export function getMovieByIndex(index: number): Movie | undefined {
  const movies = getData().movies;
  return movies[index];
}

export function searchMovies(query: string): Movie[] {
  const q = query.toLowerCase().trim();
  if (!q) return getAllMovies();
  const movies = getData().movies;
  return movies.filter(
    (m) =>
      m.title.toLowerCase().includes(q) ||
      m.director.name.toLowerCase().includes(q) ||
      m.genre.some((g) => g.toLowerCase().includes(q))
  );
}

export function getMovieCount(): number {
  return getData().movies.length;
}
