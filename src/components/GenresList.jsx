const GenresList = ({ genres, showAll, setShowAll, navigate }) => {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {(showAll ? genres : genres.slice(0, 6)).map((genre) => (
        <button
          key={genre.id}
          onClick={() => navigate(`/list/genre/${genre.name}`)}
          className="px-4 py-2 rounded-full bg-[#0E1638] text-sm hover:bg-[#1a245a] transition"
        >
          {genre.name}
        </button>
      ))}
      {genres.length > 6 && (
        <button
          onClick={() => setShowAll(prev => !prev)}
          className="px-4 py-2 rounded-full bg-[#0E1638] text-sm hover:bg-[#1a245a] transition"
        >
          {showAll ? "Show Less" : "Show More"} ›
        </button>
      )}
    </div>
  );
};

export default GenresList;
