import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Favoritos() {
  const [favoritos, setFavoritos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const lista =
      JSON.parse(localStorage.getItem("series")) || [];

    const favoritos = lista.filter(
      (serie) => serie.status === "favorito"
    );

    setFavoritos(favoritos);
  }, []);

  return (
    <div
      style={{
        backgroundColor: "#141414",
        minHeight: "100vh",
        color: "white",
        padding: "20px",
      }}
    >
      <h1>❤️ Favoritos</h1>

      {favoritos.length === 0 ? (
        <div style={{ textAlign: "center", marginTop: "60px" }}>
          <h2>😢</h2>
          <p>Nenhuma série favoritada ainda.</p>
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          {favoritos.map((serie) => (
            <div
              key={serie.id}
              onClick={() => navigate(`/serie/${serie.id}`)}
              style={{
                width: "180px",
                cursor: "pointer",
              }}
            >
              <img
                src={`https://image.tmdb.org/t/p/w300${serie.poster_path}`}
                alt={serie.name}
                style={{
                  width: "100%",
                  borderRadius: "10px",
                }}
              />

              <h3>{serie.name}</h3>

              <p>⭐ Minha nota: {serie.nota || "-"}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favoritos;