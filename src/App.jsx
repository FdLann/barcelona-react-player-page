import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import Tentang from "./pages/Tentang/Tentang";
import Navbar from "./components/navbar/Navbar";

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tentang" element={<Tentang />} />
      </Routes>
    </div>
  );
};

export default App;
