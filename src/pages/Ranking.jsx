import { useEffect, useState } from "react";

function Ranking() {
  const [series, setSeries] = useState([]);

  useEffect(() => {
    const lista =
      JSON.parse(localStorage.getItem("series")) || [];

    const ranking = lista
      .filter((serie) => serie.nota)
      .sort((a, b) => Number(b.nota) - Number(a.nota));

    setSeries(ranking);
  }, []);

  const statusTexto = {
    favorito: "❤️ Favorito",
    "quero-assistir": "📌 Quero Assistir",
    assistindo: "▶ Assistindo",
  };

  return (
    <div className="container">
      <h1>🏆 Meu Ranking</h1>

      {series.length === 0 ? (
        <p>Você ainda não avaliou nenhuma série.</p>
      ) : (
        series.map((serie, index) => {
          const medalha =
            index === 0
              ? "🥇"
              : index === 1
              ? "🥈"
              : index === 2
              ? "🥉"
              : `#${index + 1}`;

          return (
            <div
              key={serie.id}
              className="card-serie"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "20px",
                marginBottom: "20px",
                padding: "20px",
                border:
                  index === 0
                    ? "2px solid gold"
                    : index === 1
                    ? "2px solid silver"
                    : index === 2
                    ? "2px solid #cd7f32"
                    : "1px solid #333",
              }}
            >
              <img
                src={`https://image.tmdb.org/t/p/w200${serie.poster_path}`}
                alt={serie.name}
                style={{
                  width: "100px",
                  borderRadius: "10px",
                }}
              />

              <div style={{ flex: 1 }}>
                <h2 style={{ margin: 0 }}>
                  {medalha} {serie.name}
                </h2>

                <p style={{ margin: "10px 0" }}>
                  ⭐ Minha nota:{" "}
                  <strong>{Number(serie.nota)
                                .toFixed(1)
                                .replace(".", ",")}</strong>
                </p>

                <p style={{ color: "#bbb" }}>
                  {statusTexto[serie.status]}
                </p>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

export default Ranking;