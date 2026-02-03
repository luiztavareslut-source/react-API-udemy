import React from "react";
import Jogador from "./Jogador";

function JogadorList(props) {
  return (
    <div>
      {props.jogadorList.map((jogador) => (
        <Jogador 
          // 1. Resolve o erro de "unique key"
          key={jogador._id || jogador.id} 
          jogador={jogador} 
          // 2. Resolve o erro "is not a function" repassando as props
          setJogadorId={props.setJogadorId}
          setJogadorNome={props.setJogadorNome}
          setJogadorIdade={props.setJogadorIdade}
          setJogadorTime={props.setJogadorTime}
          setTextoBotao={props.setTextoBotao}
        />
      ))}
    </div>
  );
}

export default JogadorList;

