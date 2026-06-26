import { useEffect, useState } from "react";

function Estatisticas() {
  const [dados, setDados] = useState({
    total: 0,
    favoritas: 0,
    queroAssistir: 0,
    assistindo: 0,
    media: 0,
  });

  useEffect(() => {
    const lista =
      JSON.parse(localStorage.getItem("series")) || [];

    const favoritas = lista.filter(
      (serie) => serie.status === "favorito"
    ).length;

    const queroAssistir = lista.filter(
      (serie) => serie.status === "quero-assistir"
    ).length;

    const assistindo = lista.filter(
      (serie) => serie.status === "assistindo"
    ).length;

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
      queroAssistir,
      assistindo,
      media,
    });
  }, []);

  function Card({ emoji, titulo, valor }) {
    return (
      <div
        className="card-serie"
        style={{
          textAlign: "center",
          padding: "25px",
          minWidth: "220px",
          flex: 1,
        }}
      >
        <h2 style={{ marginBottom: "15px" }}>
          {emoji} {titulo}
        </h2>

        <div
          style={{
            fontSize: "42px",
            fontWeight: "bold",
            color: "#E50914",
          }}
        >
          {valor}
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>📊 Minha Biblioteca</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(230px, 1fr))",
          gap: "20px",
          marginTop: "30px",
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
          emoji="📌"
          titulo="Quero Assistir"
          valor={dados.queroAssistir}
        />

        <Card
          emoji="▶"
          titulo="Assistindo"
          valor={dados.assistindo}
        />

        <Card
          emoji="⭐"
          titulo="Nota Média"
          valor={String(dados.media).replace(".", ",")}
        />
      </div>
    </div>
  );
}

export default Estatisticas;