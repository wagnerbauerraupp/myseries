import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getSerieDetails } from "../services/tmdb";

function DetalhesSerie() {
  const { id } = useParams();
  const [serie, setSerie] = useState(null);
  const [minhaNota, setMinhaNota] = useState("");
  const navigate = useNavigate();
  const [statusAtual, setStatusAtual] = useState(null);
  const [mensagem, setMensagem] = useState("");

  useEffect(() => {
    async function carregarSerie() {
        const dados = await getSerieDetails(id);
        setSerie(dados);
        const lista =
          JSON.parse(localStorage.getItem("series")) || [];

        const salva = lista.find(
          (item) => item.id === Number(id)
          );

        if (salva) {
          if (salva.nota) {
              setMinhaNota(salva.nota);
             }

        setStatusAtual(salva.status);
          }
    }

     carregarSerie();
}, [id]);

useEffect(() => {
  const lista =
    JSON.parse(localStorage.getItem("series")) || [];

  const existe = lista.find(
    (item) => item.id === Number(id)
  );

  if (existe) {
    setStatusAtual(existe.status);
  } else {
    setStatusAtual(null);
  }
}, [id]);

function salvarSerie(status) {
  const lista =
    JSON.parse(localStorage.getItem("series")) || [];

  const existe = lista.find(
    (item) => item.id === serie.id
  );

  if (existe) {
    existe.status = status;
    existe.nota = minhaNota;
  } else {
    lista.push({
      ...serie,
      status,
      nota: minhaNota,
    });
  }

  localStorage.setItem(
    "series",
    JSON.stringify(lista)
  );

  setStatusAtual(status);

  setMensagem("✅ Série atualizada com sucesso!");

          setTimeout(() => {
          setMensagem("");
          }, 2500);
}

function removerSerie() {
  const lista =
    JSON.parse(localStorage.getItem("series")) || [];

  const novaLista = lista.filter(
    (item) => item.id !== serie.id
  );

  localStorage.setItem("series", JSON.stringify(novaLista));

  setStatusAtual(null);

  setMensagem("🗑️ Série removida da biblioteca!");

            setTimeout(() => {
            setMensagem("");
            }, 2500);
}

if (!serie) {
  return <h1>Carregando...</h1>;
}

 return (
  <div
    style={{
      backgroundColor: "#141414",
      minHeight: "100vh",
      color: "white",
      padding: "20px",
    }}
  >

<button
    onClick={() => navigate("/serie")}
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
  ← Voltar para Pesquisa
</button>


    {mensagem && (
  <div
    style={{
      position: "fixed",
      top: "90px",
      right: "20px",
      backgroundColor: "#16a34a",
      color: "white",
      padding: "15px 25px",
      borderRadius: "8px",
      boxShadow: "0 5px 15px rgba(0,0,0,.4)",
      fontWeight: "bold",
      zIndex: 9999,
    }}
  >
    {mensagem}
  </div>
)}
    <h1>{serie.name}</h1>

<img
  src={`https://image.tmdb.org/t/p/w500${serie.poster_path}`}
  alt={serie.name}
/>

<p>⭐ {serie.vote_average.toFixed(1)}</p>
<p>📅 {serie.first_air_date?.slice(0, 4)}</p>
<p>📺 Temporadas: {serie.number_of_seasons}</p>
<p>
  🎭 {serie.genres?.map(g => g.name).join(" • ")}
</p>
<p>{serie.overview}</p>

<div style={{ marginTop: "20px", marginBottom: "20px" }}>
  <label>⭐ Minha Nota:</label>

  <select
    value={minhaNota}
    onChange={(e) =>
      setMinhaNota(e.target.value)
    }
    style={{
      marginLeft: "10px",
      padding: "8px",
      borderRadius: "5px",
    }}
  >
    <option value="">Selecione</option>

    {Array.from({ length: 21 }, (_, i) => {
  const nota = (i * 0.5).toFixed(1);

  return (
    <option key={nota} value={nota}>
      {nota.replace(".", ",")}
    </option>
  );
})}
  </select>
</div>

 <div style={{ marginTop: "20px" }}>
  <button
  onClick={() => salvarSerie("favorito")}
  style={{
    backgroundColor:
      statusAtual === "favorito" ? "#ff4d4d" : "#E50914",
    transform:
      statusAtual === "favorito" ? "scale(1.05)" : "none",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "5px",
    cursor: "pointer",
    marginRight: "10px"
  }}
>
  {statusAtual === "favorito" ? "❤️ Favoritado" : "❤️ Favorito"}
</button>

<button
  onClick={() => salvarSerie("quero-assistir")}
  style={{
    backgroundColor:
      statusAtual === "quero-assistir" ? "#3b82f6" : "#2563eb",
    transform:
      statusAtual === "quero-assistir" ? "scale(1.05)" : "none",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "5px",
    cursor: "pointer",
    marginRight: "10px"
  }}
>
  {statusAtual === "quero-assistir"
    ? "📌 Na lista"
    : "📌 Quero Assistir"}
</button>

<button
  onClick={() => salvarSerie("assistindo")}
  style={{
    backgroundColor:
      statusAtual === "assistindo" ? "#16a34a" : "#22c55e",
    transform:
      statusAtual === "assistindo" ? "scale(1.05)" : "none",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "5px",
    cursor: "pointer"
  }}
>
  {statusAtual === "assistindo" ? "▶ Assistindo" : "▶ Assistir"}
</button>

<button
  onClick={removerSerie}
  style={{
    backgroundColor: "#444",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px",
    marginLeft: "10px"
  }}
>
  ❌ Remover
</button>
</div>
  </div>
);
}
export default DetalhesSerie;