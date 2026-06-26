import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getPopularSeries,
  getTrendingSeries,
  getSeriesByGenre,
} from "../services/tmdb";

function Home() {
  const [populares, setPopulares] = useState([]);
  const [series, setSeries] = useState([]);
  const navigate = useNavigate();
  const [filtro, setFiltro] = useState("todas");
  const [buscaBiblioteca, setBuscaBiblioteca] = useState("");
  const [emAlta, setEmAlta] = useState([]);
  const [recomendacoes, setRecomendacoes] = useState([]);

  useEffect(() => {
    async function carregar() {
      const popularesData = await getPopularSeries();
      const trendingData = await getTrendingSeries();

      setPopulares(popularesData);
      setEmAlta(trendingData);

      const generos = [
  { nome: "😂 Comédia", id: 35 },
  { nome: "🎭 Drama", id: 18 },
  { nome: "🚀 Ficção/Fantasia", id: 10765 },
  { nome: "🕵️ Crime", id: 80 },
  { nome: "⚔️ Ação/Aventura", id: 10759 },
];

const recomendacoesTemp = [];

for (const genero of generos) {
  const series = await getSeriesByGenre(genero.id);

  if (series.length > 0) {
    const aleatoria =
      series[Math.floor(Math.random() * series.length)];

    recomendacoesTemp.push({
      categoria: genero.nome,
      serie: aleatoria,
    });
  }
}

setRecomendacoes(recomendacoesTemp);
}

    carregar();

    const local =
      JSON.parse(localStorage.getItem("series")) || [];

    setSeries(local);
  }, []);

const favoritos = series.filter(
  (s) =>
    s.status === "favorito" &&
    s.name
      .toLowerCase()
      .includes(buscaBiblioteca.toLowerCase())
);

const queroAssistir = series.filter(
  (s) =>
    s.status === "quero-assistir" &&
    s.name
      .toLowerCase()
      .includes(buscaBiblioteca.toLowerCase())
);

const assistindo = series.filter(
  (s) =>
    s.status === "assistindo" &&
    s.name
      .toLowerCase()
      .includes(buscaBiblioteca.toLowerCase())
);


  function serieSurpresa() {
    if (!populares.length) return;

    const random =
      populares[Math.floor(Math.random() * populares.length)];

    navigate(`/serie/${random.id}`);
  }

  function Carrossel({ titulo, lista }) {
    return (
      <div style={{ marginBottom: "30px" }}>
        <h2 style={{ marginBottom: "10px" }}>{titulo}</h2>

        <div
          style={{
            display: "flex",
            overflowX: "auto",
            gap: "12px",
            paddingBottom: "10px",
          }}
        >
          {lista.length === 0 ? (
            <p style={{ opacity: 0.6 }}>Nada aqui ainda</p>
          ) : (
            lista.map((serie) => (
              <div
                key={serie.id}
                onClick={() => navigate(`/serie/${serie.id}`)}
                style={{
                  minWidth: "180px",
                  cursor: "pointer",
                  transition: "transform 0.3s ease",
                  position: "relative",
                  zIndex: 1,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.08)";
                  e.currentTarget.style.zIndex = "10";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.zIndex = "1";
                }}
              >
                <img
                  src={`https://image.tmdb.org/t/p/w300${serie.poster_path}`}
                  alt={serie.name}
                  style={{
                    width: "180px",
                    height: "270px",
                    objectFit: "cover",
                    borderRadius: "12px",
                    boxShadow: "0 8px 18px rgba(0,0,0,.45)",
                  }}
                />

<div
  style={{
    textAlign: "center",
    marginTop: "5px",
  }}
>
  <p
    style={{
      fontSize: "12px",
      margin: 0,
      fontWeight: "bold",
    }}
  >
    {serie.name}
  </p>

  <p
    style={{
      color: "gold",
      margin: "4px 0 0 0",
      fontSize: "12px",
    }}
  >
    ⭐ {Number(serie.vote_average).toFixed(1)}
  </p>
</div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

const bannerSerie =
  emAlta.length > 0 ? emAlta[0] : null;

const serieDoDia =
  populares.length > 0
    ? populares[
        new Date().getDate() % populares.length
      ]
    : null;





  
  return (
    <div
      style={{
        backgroundColor: "#141414",
        minHeight: "100vh",
        color: "white",
        padding: "20px",
      }}
    >
      <div
  style={{
    marginBottom: "25px",
  }}
>
  <h1
    style={{
      fontSize: "42px",
      marginBottom: "5px",
      color: "#E50914",
    }}
  >
    🎬 MySeries
  </h1>

  <p
    style={{
      color: "#ccc",
      margin: 0,
    }}
  >
    Organize, descubra e acompanhe suas séries favoritas.
  </p>
</div>

{bannerSerie && (
  <div
    style={{
      height: "500px",
      borderRadius: "12px",
      marginBottom: "30px",
      backgroundImage: `url(https://image.tmdb.org/t/p/original${bannerSerie.backdrop_path})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      display: "flex",
      alignItems: "end",
      padding: "30px",
    }}
  >
    <div
      style={{
        backgroundColor: "rgba(0,0,0,0.7)",
        padding: "20px",
        borderRadius: "10px",
        maxWidth: "700px",
      }}
    >
      <h1>{bannerSerie.name}</h1>

      <p>
        {bannerSerie.overview?.slice(0, 180)}...
      </p>

      <button
        onClick={() =>
          navigate(`/serie/${bannerSerie.id}`)
        }
        style={{
          backgroundColor: "#E50914",
          color: "white",
          border: "none",
          padding: "12px 24px",
          fontWeight: "bold",
          fontSize: "16px",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
       ▶ Ver Detalhes
      </button>
    </div>
  </div>
)}

      <button
        onClick={serieSurpresa}
        style={{
          backgroundColor: "#E50914",
          color: "white",
          border: "none",
          padding: "10px 15px",
          borderRadius: "5px",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        🎲 Série Aleatória
      </button>

      <div
  style={{
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
    flexWrap: "wrap",
  }}
>
  <button onClick={() => setFiltro("todas")}>
    Todas
  </button>

  <button onClick={() => setFiltro("favoritos")}>
    ❤️ Favoritos
  </button>

  <button onClick={() => setFiltro("quero-assistir")}>
    📌 Quero Assistir
  </button>

  <button onClick={() => setFiltro("assistindo")}>
    ▶ Assistindo
  </button>
</div>

<input
  type="text"
  placeholder="🔍 Pesquisar na minha coleção..."
  value={buscaBiblioteca}
  onChange={(e) => setBuscaBiblioteca(e.target.value)}
  style={{
    width: "100%",
    maxWidth: "400px",
    padding: "10px",
    borderRadius: "5px",
    border: "none",
    marginBottom: "20px",
  }}
/>

      <Carrossel titulo="🔥 Em Alta" lista={emAlta} />

      {serieDoDia && (
  <div
    style={{
      backgroundColor: "#1f1f1f",
      padding: "20px",
      borderRadius: "12px",
      marginBottom: "30px",
      display: "flex",
      gap: "20px",
      alignItems: "center",
    }}
  >
    <img
      src={`https://image.tmdb.org/t/p/w300${serieDoDia.poster_path}`}
      alt={serieDoDia.name}
      style={{
        width: "150px",
        borderRadius: "8px",
      }}
    />

    <div>
      <h2>🎁 Série do Dia</h2>

      <h3>{serieDoDia.name}</h3>

      <p>
        ⭐ {serieDoDia.vote_average?.toFixed(1)}
      </p>

      <button
        onClick={() =>
          navigate(`/serie/${serieDoDia.id}`)
        }
        style={{
          backgroundColor: "#E50914",
          color: "white",
          border: "none",
          padding: "10px 15px",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Ver Detalhes
      </button>
    </div>
  </div>
)}

<Carrossel
  titulo="💡 Recomendações Para Você"
  lista={recomendacoes.map((item) => item.serie)}
/>

      <Carrossel titulo="🔥 Populares" lista={populares} />

     {(filtro === "todas" || filtro === "favoritos") && (
  <Carrossel
    titulo="❤️ Favoritos"
    lista={favoritos}
  />
)}

{(filtro === "todas" ||
  filtro === "quero-assistir") && (
  <Carrossel
    titulo="📌 Quero Assistir"
    lista={queroAssistir}
  />
)}

{(filtro === "todas" ||
  filtro === "assistindo") && (
  <Carrossel
    titulo="▶ Assistindo"
    lista={assistindo}
  />
)}
    </div>
  );
}

export default Home;