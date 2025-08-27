import { useState } from "react";
import "./Carrinho.css";

export default function Carrinho() {
  // Estado para armazenar a quantidade
  const [quantidade, setQuantidade] = useState(0);

  // Função para adicionar item
  function adicionarItem() {
    setQuantidade(quantidade + 1);
  }

  // Função para remover item (sem deixar negativo)
  function removerItem() {
    if (quantidade > 0) {
      setQuantidade(quantidade - 1);
    }
  }

  return (
    <div className="carrinho-container">
      <span className="icone">🛒</span>
      <div className="controle">
        <button className="btn" onClick={removerItem}>−</button>
        <span className="valor">{quantidade}</span>
        <button className="btn" onClick={adicionarItem}>+</button>
      </div>
    </div>
  );
}
