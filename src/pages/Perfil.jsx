import { useEffect, useState } from "react";

function Perfil() {
  const [dados, setDados] = useState({
    total: 0,
    favoritas: 0,
    assistindo: 0,
    queroAssistir: 0,
    melhorSerie: null,
    media: "0.0",
  });

  useEffect(() => {
    const lista =
      JSON.parse(localStorage.getItem("series")) || [];

    const favoritas = lista.filter(
      (serie) => serie.status === "favorito"
    ).length;

    const assistindo = lista.filter(
      (serie) => serie.status === "assistindo"
    ).length;

    const queroAssistir = lista.filter(
      (serie) => serie.status === "quero-assistir"
    ).length;

    const melhorSerie = [...lista]
      .filter((serie) => serie.nota)
      .sort((a, b) => Number(b.nota) - Number(a.nota))[0];

    const notas = lista
      .filter((serie) => serie.nota)
      .map((serie) => Number(serie.nota));

    const media =
      notas.length > 0
        ? (
            notas.reduce((a, b) => a + b, 0) /
            notas.length
          ).toFixed(1)
        : "0.0";

    setDados({
      total: lista.length,
      favoritas,
      assistindo,
      queroAssistir,
      melhorSerie,
      media,
    });
  }, []);

  function Card({ emoji, titulo, valor }) {
    return (
      <div
        className="card-serie"
        style={{
          textAlign: "center",
          padding: "20px",
        }}
      >
        <h3>{emoji} {titulo}</h3>

        <div
          style={{
            fontSize: "34px",
            color: "#E50914",
            fontWeight: "bold",
          }}
        >
          {valor}
        </div>
      </div>
    );
  }

  return (
    <div className="container">

      <div
        style={{
          textAlign: "center",
          marginBottom: "40px",
        }}
      >
        <div
          style={{
            width: "130px",
            height: "130px",
            borderRadius: "50%",
            background: "#E50914",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            fontSize: "52px",
            fontWeight: "bold",
            margin: "0 auto 20px",
          }}
        >
          W
        </div>

        <h1 style={{ marginBottom: "5px" }}>
          Wagner Raupp
        </h1>

        <p style={{ color: "#bbb" }}>
          Minha biblioteca de séries
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(220px,1fr))",
          gap: "20px",
        }}
      >
        <Card
          emoji="📚"
          titulo="Total"
          valor={dados.total}
        />

        <Card
          emoji="❤️"
          titulo="Favoritas"
          valor={dados.favoritas}
        />

        <Card
          emoji="▶"
          titulo="Assistindo"
          valor={dados.assistindo}
        />

        <Card
          emoji="📌"
          titulo="Quero Assistir"
          valor={dados.queroAssistir}
        />

        <Card
          emoji="⭐"
          titulo="Nota Média"
          valor={dados.media}
        />
      </div>

      {dados.melhorSerie && (
        <div
          className="card-serie"
          style={{
            marginTop: "35px",
            padding: "25px",
            textAlign: "center",
          }}
        >
          <h2>🏆 Melhor Série Avaliada</h2>

          <img
            src={`https://image.tmdb.org/t/p/w300${dados.melhorSerie.poster_path}`}
            alt={dados.melhorSerie.name}
            style={{
              width: "180px",
              borderRadius: "12px",
              marginTop: "15px",
            }}
          />

          <h2>{dados.melhorSerie.name}</h2>

          <p
            style={{
              color: "#FFD700",
              fontSize: "22px",
              fontWeight: "bold",
            }}
          >
            ⭐ Minha nota: {Number(dados.melhorSerie.nota)
                              .toFixed(1)
                              .replace(".", ",")}
          </p>
        </div>
      )}
    </div>
  );
}

export default Perfil;