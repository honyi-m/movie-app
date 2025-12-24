const ListHeader = ({ query, genre, navigate }) => (
  <div className="flex items-center pt-6 mb-8">
    <button
      onClick={() => navigate(-1)}
      className="p-2 rounded-full bg-[#222C4F]"
    >
      <svg width="24" height="24" fill="none" stroke="white" strokeWidth="2">
        <path d="M15 18l-6-6 6-6" />
      </svg>
    </button>

    <div className="flex-1 text-center">
      <h2 className="text-lg font-semibold">Result</h2>
      <p className="text-sm text-slate-400">for "{query || genre}"</p>
    </div>

    <div className="w-10" />
  </div>
);

export default ListHeader;
