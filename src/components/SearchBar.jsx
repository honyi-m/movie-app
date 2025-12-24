const SearchBar = ({ searchValue, setSearchValue, onSearch }) => {
  return (
    <div className="relative w-full mb-10">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 21l-4.35-4.35m1.85-5.65a7.5 7.5 0 11-15 0 7.5 7.5 0 0115 0z"
        />
      </svg>

      <input
        type="text"
        placeholder="Search movies..."
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        onKeyDown={onSearch}
        className="
          w-full bg-[#0E1638]
          pl-12 pr-4 py-4
          rounded-2xl
          outline-none
          text-sm
          placeholder:text-slate-400
        "
      />
    </div>
  );
};

export default SearchBar;
