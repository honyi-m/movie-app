import React from "react";
import MovieCard from "./MovieCard"; 

const MovieList = ({ movies, favorites, toggleFavorite, navigate, hasMore, loadMore }) => (
  <div className="space-y-6 pb-10">
    {movies.map((movie) => (
      <MovieCard
        key={movie.id}
        movie={movie}
        isFav={favorites.includes(movie.id)}
        toggleFavorite={toggleFavorite}
        navigate={navigate}
      />
    ))}

    {hasMore && movies.length > 0 && (
      <button
        onClick={loadMore}
        className="w-full py-3 mt-6 bg-[#1a245a] rounded-xl"
      >
        Show More
      </button>
    )}
  </div>
);

export default MovieList;
