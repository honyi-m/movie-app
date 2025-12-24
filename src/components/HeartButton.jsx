const HeartButton = ({ isFav, onClick, size = 6 }) => (
  <button
    onClick={onClick}
    className="flex items-center justify-center"
  >
    {isFav ? (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className={`w-${size} h-${size} text-red-500`}
        fill="currentColor"
      >
        <path d="M12 21s-7.5-4.5-10-9.5C.3 7.5 3 4 6.5 4 9 4 12 7 12 7s3-3 5.5-3C21 4 23.7 7.5 22 11.5 19.5 16.5 12 21 12 21z" />
      </svg>
    ) : (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className={`w-${size} h-${size} text-white`}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 21s-7.5-4.5-10-9.5C.3 7.5 3 4 6.5 4 9 4 12 7 12 7s3-3 5.5-3C21 4 23.7 7.5 22 11.5 19.5 16.5 12 21 12 21z"
        />
      </svg>
    )}
  </button>
);

export default HeartButton;
