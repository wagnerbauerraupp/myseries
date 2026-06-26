import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function QueroAssistir() {
  const [lista, setLista] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const series =
      JSON.parse(localStorage.getItem("series")) || [];

    const queroAssistir = series.filter(
      (serie) => serie.status === "quero-assistir"
    );

    setLista(queroAssistir);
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
      <h1>📌 Quero Assistir</h1>

      {lista.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            marginTop: "60px",
          }}
        >
          <h2>🎬</h2>
          <p>Nenhuma série adicionada à lista.</p>
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          {lista.map((serie) => (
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

              <p>
                ⭐ Minha nota: {serie.nota || "-"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default QueroAssistir;