import InfoBox from "./InfoBox";

const MovieInfo = ({ movie }) => (
  <div className="lg:w-2/3">
    <h1 className="lg:hidden font-inter font-bold text-[32px] leading-tight">{movie.title}</h1>
    <div className="mt-2 text-sm text-slate-300">{movie.genres?.join(", ") || "-"}</div>
    <div className="mt-6 flex gap-3 flex-wrap">
      <InfoBox>{movie.rated || "-"}</InfoBox>
      <InfoBox>{movie.year || "-"}</InfoBox>
      <InfoBox>{movie.runtime || "-"}</InfoBox>
    </div>
    <p className="mt-6 max-w-3xl text-sm leading-relaxed">{movie.plot || "-"}</p>
  </div>
);

export default MovieInfo;
