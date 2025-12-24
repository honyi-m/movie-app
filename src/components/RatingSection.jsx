import RatingCircle from "../components/RatingCircle";

const RatingSection = ({ movie }) => {
  const ratingsArray = (() => {
    try {
      return movie.ratings ? JSON.parse(movie.ratings) : [];
    } catch {
      return [];
    }
  })();

  const imdbRatingText =
    ratingsArray.find(r => r.Source === "Internet Movie Database")?.Value || "-";

  const imdbRatingValue = (() => {
    const num = imdbRatingText.split("/")[0];
    return parseFloat(num) || 0;
  })();

  const imdbVotes = movie.imdb_votes || "-";

  const rtRating =
    ratingsArray.find(r => r.Source === "Rotten Tomatoes")?.Value;

  const mcRating =
    ratingsArray.find(r => r.Source === "Metacritic")?.Value;

  return (
    <div className="mt-8">
      {/* MOBILE: one row | DESKTOP: left column */}
      <div className="flex items-center gap-6">
        {/* Circle */}
        <RatingCircle rating={imdbRatingValue} size={70} stroke={6} />

        {/* IMDB text */}
        <div className="text-sm text-slate-300">
          <div className="text-white font-semibold">
            {imdbVotes}
          </div>
          <div>ratings on IMDB</div>
        </div>

        {/* Rotten + Metacritic (mobile inline) */}
        <div className="ml-auto text-sm text-slate-300 lg:hidden">
          {rtRating && <div>{rtRating} on Rotten Tomatoes</div>}
          {mcRating && <div>{mcRating} on Metacritic</div>}
        </div>
      </div>

      {/* Desktop only */}
      <div className="hidden lg:block mt-4 text-sm text-slate-300">
        {rtRating && <div>{rtRating} on Rotten Tomatoes</div>}
        {mcRating && <div>{mcRating} on Metacritic</div>}
      </div>
    </div>
  );
};

export default RatingSection;
