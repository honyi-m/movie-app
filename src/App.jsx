import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import List from "./pages/List";
import Detail from "./pages/Detail";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/list/search/:query" element={<List />} />
      <Route path="/list/genre/:genre" element={<List />} />
      <Route path="/movie/:id" element={<Detail />} />
    </Routes>
  </BrowserRouter>
);

export default App;
