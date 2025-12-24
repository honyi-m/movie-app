const DetailRow = ({ label, value, isLast }) => (
  <div className={`flex justify-between gap-4 pb-2 ${!isLast ? "border-b border-slate-700" : ""}`}>
    <span className="text-slate-400">{label}</span>
    <span>{value || "-"}</span>
  </div>
);

const DetailRows = ({ movie }) => (
  <div className="space-y-4 text-sm">
    <DetailRow label="Directors" value={movie.director} />
    <DetailRow label="Writers" value={movie.writer} />
    <DetailRow label="Actors" value={movie.actors} />
    <DetailRow label="Country" value={movie.country} />
    <DetailRow label="Language" value={movie.language} />
    <DetailRow label="Awards" value={movie.awards} isLast />
  </div>
);

export default DetailRows;