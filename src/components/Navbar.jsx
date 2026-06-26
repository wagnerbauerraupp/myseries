import { Link } from "react-router-dom";

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "bold",
  fontSize: "16px",
};

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "18px 30px",
        backgroundColor: "#000",
        boxShadow: "0 3px 15px rgba(0,0,0,.5)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <h2 style={{ color: "#E50914", margin: 0 }}>
        🎬 MySeries
      </h2>

      <div
        style={{
          display: "flex",
          gap: "25px",
          flexWrap: "wrap",
        }}
      >
        <Link to="/" style={linkStyle}>
          🏠 Início
        </Link>

        <Link to="/serie" style={linkStyle}>
          🔍 Pesquisar
        </Link>

        <Link to="/favoritos" style={linkStyle}>
          ❤️ Favoritos
        </Link>

        <Link to="/quero-assistir" style={linkStyle}>
          📌 Quero Assistir
        </Link>

        <Link to="/assistindo" style={linkStyle}>
          ▶ Assistindo
        </Link>

        <Link to="/ranking" style={linkStyle}>
          🏆 Ranking
        </Link>

        <Link to="/estatisticas" style={linkStyle}>
          📊 Estatísticas
        </Link>

        <Link to="/perfil" style={linkStyle}>
          👤 Perfil
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;