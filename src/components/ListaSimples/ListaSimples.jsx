import { useState } from "react";
import "./ListaSimples.css";

export default function ListaSimples() {
  // Estado para armazenar o texto do input
  const [texto, setTexto] = useState("");

  // Estado para armazenar a lista de itens
  const [itens, setItens] = useState([]);

  // Função para adicionar item
  function adicionarItem() {
    if (texto.trim() === "") return; // evita adicionar vazio
    setItens([...itens, texto]);
    setTexto(""); // limpa o input
  }

  // Função para remover item
  function removerItem(indice) {
    setItens(itens.filter((_, i) => i !== indice));
  }

  // Pressionar Enter para adicionar
  function aoPressionarEnter(e) {
    if (e.key === "Enter") adicionarItem();
  }

  return (
    <div className="lista-container">
      <h2>Minha Lista</h2>

      <div className="input-area">
        <input
          type="text"
          placeholder="Digite algo..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={aoPressionarEnter}
        />
        <button onClick={adicionarItem}>Adicionar</button>
      </div>

      <ul className="lista">
        {itens.map((item, index) => (
          <li key={index} className="lista-item">
            <span>{item}</span>
            <button
              className="remover"
              onClick={() => removerItem(index)}
              aria-label={`Remover ${item}`}
              title="Remover"
            >
              🗑️
            </button>
          </li>
        ))}
      </ul>

      {itens.length === 0 && (
        <p className="vazio">Nenhum item ainda. Adicione o primeiro! ✨</p>
      )}
    </div>
  );
}
