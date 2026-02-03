import React, { useState } from 'react'; // Importação única e correta
import axios from "axios";

function Jogador(props) {
    const excluiJogador = (jogadorId) => {
        axios.delete(`http://127.0.0.1:8000/jogadores/${jogadorId}`)
            .then(resposta => {
                alert("Jogador removido com sucesso");
                window.location.reload(); // Recarrega para atualizar a lista
            })
            .catch(error => console.log(error));
    };

    const editaJogador = (jogador) => {
        // Certifique-se de usar os nomes exatos que vêm do seu banco (ex: jogador_nome ou nome)
        props.setJogadorId(jogador._id || jogador.id); 
        props.setJogadorNome(jogador.jogador_nome || jogador.nome);
        props.setJogadorIdade(jogador.jogador_idade || jogador.idade);
        props.setJogadorTime(jogador.jogador_time || jogador.time);
        
        // CORREÇÃO AQUI: Troque a vírgula por ponto
        if (props.setTextoBotao) {
            props.setTextoBotao('Atualizar');
        }
    };

    return (
        <div>
            <p>
                <span className="fw-bold">
                    {props.jogador.jogador_nome || props.jogador.nome} - {props.jogador.jogador_idade || props.jogador.idade} - {props.jogador.jogador_time || props.jogador.time}
                </span>
                <button 
                    onClick={() => editaJogador(props.jogador)}     
                    className="btn btn-sm"
                >
                    <span className="badge rounded-pill bg-info">Editar</span>
                </button>

                <button 
                    onClick={() => excluiJogador(props.jogador._id || props.jogador.id)}
                    className="btn btn-sm"
                >
                    <span className="badge rounded-pill bg-danger">X</span>
                </button>
            </p>
        </div>
    );
}

export default Jogador;