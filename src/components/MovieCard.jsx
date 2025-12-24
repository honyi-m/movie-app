import React from "react";
import HeartButton from "./HeartButton";

const MovieCard = ({ movie, isFav, toggleFavorite, navigate }) => {
  const handleCardClick = () => {
    if (!movie?.id) return;
    navigate(`/movie/${movie.id}`);
  };

  return (
    <div>
      <div
        onClick={handleCardClick}
        className="flex gap-4 cursor-pointer hover:bg-[#0E1638] p-2 rounded-xl transition"
      >
        {movie.poster && (
          <img
            src={movie.poster}
            alt={movie.title || "Movie poster"}
            className="w-32 lg:w-36 h-40 object-cover rounded-xl"
          />
        )}

        <div className="flex-1">
          <h3 className="text-2xl lg:text-3xl font-semibold leading-tight">
            {movie.title || "Untitled"}
          </h3>

          {movie.genres && (
            <div className="text-sm text-slate-400 mt-1">{movie.genres.join(", ")}</div>
          )}

          <div className="flex items-center gap-2 text-sm text-slate-400 mt-1">
            {movie.year && <span>{movie.year}</span>}
            {movie.country && (
              <>
                <span>•</span>
                <span>{movie.country}</span>
              </>
            )}
            {movie.imdb_rating && (
              <>
                <span>•</span>
                <span className="text-yellow-400">⭐ {movie.imdb_rating}</span>
              </>
            )}
          </div>
        </div>

        {/* HeartButton */}
        <HeartButton
          isFav={isFav}
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(movie.id);
          }}
          size={6} // اندازه قلب مثل قبل
        />
      </div>

      <hr className="mt-4 border-slate-700" />
    </div>
  );
};

export default MovieCard;
