const BASE_URL = "https://www.omdbapi.com/";
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

// One helper that every API call goes through
async function request(params) {
  if (!API_KEY) {
    throw new Error("Missing API key. Add VITE_OMDB_API_KEY to your .env file.");
  }

  const query = new URLSearchParams({ apikey: API_KEY, ...params });
  const response = await fetch(`${BASE_URL}?${query}`);

  if (!response.ok) {
    throw new Error("Network error. Please try again.");
  }

  const data = await response.json();

  // OMDb returns HTTP 200 even for errors, so check Response manually
  if (data.Response === "False") {
    throw new Error(data.Error || "Something went wrong.");
  }

  return data;
}

// Search movies by title (10 results per page)
export async function searchMovies(title, page = 1) {
  const data = await request({ s: title, type: "movie", page });
  return { movies: data.Search, total: Number(data.totalResults) };
}

// Get full details of one movie using its IMDb id
export function getMovieDetails(imdbID) {
  return request({ i: imdbID, plot: "full" });
}
