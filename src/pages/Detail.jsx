import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import HeartButton from "../components/HeartButton";
import RatingSection from "../components/RatingSection";
import MovieInfo from "../components/MovieInfo";
import DetailRows from "../components/DetailRows";
import Loading from "../components/Loading";
import { getMovieDetail } from "../api/movieApi";

const Detail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const isFav = movie ? favorites.includes(movie.id) : false;

  const toggleFavorite = () => {
    if (!movie) return;
    setFavorites(prev =>
      prev.includes(movie.id)
        ? prev.filter(f => f !== movie.id)
        : [...prev, movie.id]
    );
  };

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    setLoading(true);
    getMovieDetail(id)
      .then(res => {
        if (!res?.data) {
          navigate("/", { replace: true });
          return;
        }
        setMovie(res.data);
      })
      .catch(() => navigate("/", { replace: true }))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return <Loading />;
  if (!movie) return null;

  return (
    <div className="relative min-h-screen bg-[#070D23] text-white pb-28 lg:pb-0">
      {/* BACKGROUND */}
      <div
        className="absolute inset-0 h-[85vh] bg-cover bg-center"
        style={{ backgroundImage: `url(${movie.images?.[0] || movie.poster})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#070D23]/60 via-[#070D23]/80 to-[#070D23]/100" />
      </div>

      <div className="relative z-10 px-4 lg:px-24 pt-6">
        {/* BACK BUTTON */}
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-full hover:opacity-80"
          style={{ background: "#222C4F" }}
        >
          <svg width="24" height="24" fill="none" stroke="white" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        {/* ================= MOBILE LAYOUT ================= */}
        <div className="lg:hidden mt-20 space-y-6">
          {/* 3 - TITLE */}
          <h1 className="font-inter font-bold text-[32px] leading-tight">
            {movie.title}
          </h1>

          {/* 4 - GENRES */}
          <div className="text-sm text-slate-300">
            {movie.genres?.join(", ") || "-"}
          </div>

          {/* 5 - PLOT */}
          <p className="text-sm leading-relaxed text-slate-200">
            {movie.plot || "-"}
          </p>

          {/* 6 - INFO */}
          <div className="flex gap-3 flex-wrap">
            <div className="px-4 py-2 rounded-lg bg-white/10 text-sm">
              {movie.rated || "-"}
            </div>
            <div className="px-4 py-2 rounded-lg bg-white/10 text-sm">
              {movie.year || "-"}
            </div>
            <div className="px-4 py-2 rounded-lg bg-white/10 text-sm">
              {movie.runtime || "-"}
            </div>
          </div>

          {/* 7 - RATING */}
          <RatingSection movie={movie} />

          {/* 8 - SECOND IMAGE */}
          <img
            src={movie.poster}
            alt={movie.title}
            className="w-[406px] h-[637px] mx-auto rounded-[18px] object-cover"
          />

          {/* 9 - DETAILS TABLE */}
          <DetailRows movie={movie} />
        </div>

        {/* ================= DESKTOP LAYOUT ================= */}
        <div className="hidden lg:flex mt-24 gap-10">
          {/* LEFT */}
          <div className="w-1/3">
            <img
              src={movie.poster}
              alt={movie.title}
              className="w-56 rounded-2xl shadow-2xl"
            />
            <RatingSection movie={movie} />
          </div>

          {/* RIGHT */}
          <div className="w-2/3">
            <div className="flex items-start justify-between gap-6">
              <h1 className="font-inter font-bold text-[48px] leading-[100%] max-w-[85%]">
                {movie.title}
              </h1>
              <HeartButton isFav={isFav} onClick={toggleFavorite} size={7} />
            </div>

            <MovieInfo movie={movie} />
            <DetailRows movie={movie} />
          </div>
        </div>
      </div>

      {/* 10 - MOBILE FAVORITE BUTTON */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 p-4 bg-[#070D23]">
        <button
          onClick={toggleFavorite}
          className="w-full py-4 rounded-xl font-semibold text-white"
          style={{ background: "var(--Accent, #724CF9)" }}
        >
          {isFav ? "Remove from Favorite" : "Add to Favorite"}
        </button>
      </div>
    </div>
  );
};

export default Detail;
