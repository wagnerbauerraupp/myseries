import { useState } from "react";
import { searchSeries } from "../services/tmdb";
import { useNavigate } from "react-router-dom";

function Serie() {
  const [busca, setBusca] = useState("");
  const [resultados, setResultados] = useState([]);
  const navigate = useNavigate();

  async function pesquisar() {
    if (!busca.trim()) return;

    const dados = await searchSeries(busca);
    setResultados(dados);
  }

  return (
    <div
      style={{
        backgroundColor: "#141414",
        minHeight: "100vh",
        color: "white",
        padding: "30px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        🔍 Pesquisar Séries
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          marginBottom: "40px",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          placeholder="Digite o nome da série..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") pesquisar();
          }}
          style={{
            width: "420px",
            maxWidth: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "none",
            fontSize: "16px",
          }}
        />

        <button
          onClick={pesquisar}
          style={{
            backgroundColor: "#E50914",
            color: "white",
            border: "none",
            padding: "12px 22px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Buscar
        </button>
      </div>

      {resultados.length > 0 && (
        <h2 style={{ marginBottom: "25px" }}>
          Resultados encontrados: {resultados.length}
        </h2>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fill, minmax(190px, 1fr))",
          gap: "25px",
        }}
      >
        {resultados.map((serie) => (
          <div
            key={serie.id}
            onClick={() => navigate(`/serie/${serie.id}`)}
            style={{
              backgroundColor: "#1f1f1f",
              borderRadius: "12px",
              overflow: "hidden",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.03)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            <img
              src={
                serie.poster_path
                  ? `https://image.tmdb.org/t/p/w300${serie.poster_path}`
                  : "https://via.placeholder.com/300x450?text=Sem+Imagem"
              }
              alt={serie.name}
              style={{
                width: "100%",
                height: "290px",
                objectFit: "cover",
              }}
            />

            <div
              style={{
                padding: "15px",
              }}
            >
              <h3
                style={{
                  margin: "0 0 10px 0",
                  fontSize: "17px",
                  minHeight: "45px",
                }}
              >
                {serie.name}
              </h3>

              <p
                style={{
                  color: "gold",
                  margin: "5px 0",
                  fontWeight: "bold",
                }}
              >
                ⭐ {Number(serie.vote_average)
                  .toFixed(1)
                  .replace(".", ",")}
              </p>

              <p
                style={{
                  margin: "5px 0",
                  color: "#ccc",
                }}
              >
                📅{" "}
                {serie.first_air_date
                  ? serie.first_air_date.slice(0, 4)
                  : "N/D"}
              </p>

              <button
                style={{
                  marginTop: "12px",
                  width: "100%",
                  backgroundColor: "#E50914",
                  color: "white",
                  border: "none",
                  padding: "10px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Ver detalhes
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Serie;