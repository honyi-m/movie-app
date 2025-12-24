import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { searchMovies, getGenreMovies } from "../api/movieApi";

import MovieList from "../components/MovieList";
import Loading from "../components/Loading";
import ListHeader from "../components/ListHeader";
import SearchBar from "../components/SearchBar";

const List = () => {
  const { query, genre } = useParams();
  const navigate = useNavigate();

  const [movies, setMovies] = useState([]);
  const [searchValue, setSearchValue] = useState(query || "");
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);

  const moviesPerPage = 8;

  const fetchMovies = async (currentPage = 1, append = false) => {
    setLoading(true);
    try {
      let res;
      if (query) res = await searchMovies(query, currentPage);
      else if (genre) res = await getGenreMovies(genre, currentPage);
      else {
        setLoading(false);
        return;
      }

      const newMovies = res?.data?.data || [];
      const validMovies = newMovies.filter((m) => m.id);

      setMovies((prev) => (append ? [...prev, ...validMovies] : validMovies));
      setHasMore(validMovies.length === moviesPerPage);
    } catch (error) {
      console.error("Error fetching movies:", error);
      setMovies([]);
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setPage(1);
    fetchMovies(1, false);
  }, [query, genre]);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const handleSearch = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (searchValue.trim()) navigate(`/list/search/${searchValue}`);
    }
  };

  const toggleFavorite = (id) => {
    if (!id) return;
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const loadMore = () => {
    const next = page + 1;
    setPage(next);
    fetchMovies(next, true);
  };

  return (
    <div className="min-h-screen bg-[#070D23] text-white px-4 sm:px-6 lg:px-12">
      <ListHeader query={query} genre={genre} navigate={navigate} />
      <SearchBar
        searchValue={searchValue}
        setSearchValue={setSearchValue}
        onSearch={handleSearch}
      />

      {loading && <Loading />}
      {!loading && movies.length === 0 && (
        <p className="text-center text-slate-400 mt-20">No results found</p>
      )}

      {!loading && movies.length > 0 && (
        <MovieList
          movies={movies}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
          navigate={navigate}
          hasMore={hasMore}
          loadMore={loadMore}
        />
      )}
    </div>
  );
};

export default List;
