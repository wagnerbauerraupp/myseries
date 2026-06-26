const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const BASE_URL = "https://api.themoviedb.org/3";

export async function getPopularSeries() {
  const response = await fetch(
    `${BASE_URL}/tv/popular?api_key=${API_KEY}&language=pt-BR`
  );

  const data = await response.json();

  return data.results;
}

export async function searchSeries(query) {
  const response = await fetch(
    `${BASE_URL}/search/tv?api_key=${API_KEY}&language=pt-BR&query=${query}`
  );

  const data = await response.json();

  return data.results;
}

export async function getSerieDetails(id) {
  const response = await fetch(
    `${BASE_URL}/tv/${id}?api_key=${API_KEY}&language=pt-BR`
  );

  const data = await response.json();

  return data;
}

export async function getTrendingSeries() {
  const response = await fetch(
    `${BASE_URL}/trending/tv/week?api_key=${API_KEY}&language=pt-BR`
  );

  const data = await response.json();

  return data.results;
}

export async function getSeriesByGenre(genreId) {
  const response = await fetch(
    `${BASE_URL}/discover/tv?api_key=${API_KEY}&language=pt-BR&with_genres=${genreId}`
  );

  const data = await response.json();

  return data.results;
}