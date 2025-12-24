import { useEffect, useState } from "react";
import { getGenres } from "../api/movieApi";
import { useNavigate } from "react-router-dom";
import Logo from "../components/Logo";
import SearchBar from "../components/SearchBar";
import GenresList from "../components/GenresList";

const Home = () => {
  const [genres, setGenres] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getGenres().then(res => setGenres(res.data));
  }, []);

  const handleSearch = (e) => {
    if (e.key === "Enter" && searchValue.trim()) {
      navigate(`/list/search/${searchValue}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#070D23] text-white flex items-center justify-center">
      <div className="w-full max-w-4xl px-4 text-center">
        <Logo />
        <SearchBar searchValue={searchValue} setSearchValue={setSearchValue} onSearch={handleSearch} />
        <GenresList genres={genres} showAll={showAll} setShowAll={setShowAll} navigate={navigate} />
      </div>
    </div>
  );
};

export default Home;
