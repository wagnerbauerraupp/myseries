import { BrowserRouter, Routes, Route } from "react-router-dom";
import DetalhesSerie from "./pages/DetalhesSerie";
import Navbar from "./components/Navbar";
import QueroAssistir from "./pages/QueroAssistir";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import Serie from "./pages/Serie";
import Favoritos from "./pages/Favoritos";
import Ranking from "./pages/Ranking";
import Estatisticas from "./pages/Estatisticas";
import Perfil from "./pages/Perfil";
import Footer from "./components/Footer";
import Assistindo from "./pages/Assistindo";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/serie" element={<Serie />} />
        <Route path="/serie/:id" element={<DetalhesSerie />} />
        <Route path="/favoritos" element={<Favoritos />} />
        <Route path="/ranking" element={<Ranking />} />
        <Route path="/estatisticas" element={<Estatisticas />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/quero-assistir" element={<QueroAssistir />} />
        <Route path="/assistindo" element={<Assistindo />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;