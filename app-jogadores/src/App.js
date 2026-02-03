import JogadorList from './components/JogadorList';
import Jogador from './components/Jogador';
import { useState,useEffect } from 'react';
import axios from 'axios';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'


function App() {
  const [jogadorList, setJogadorList] = useState([{}]);
  const [jogadorNome, setJogadorNome] = useState('');
  const [jogadorIdade, setJogadorIdade] = useState('');
  const [jogadorTime, setJogadorTime] = useState('');
  const [jogadorId, setJogadorId] = useState('');
  const[textoBotao,setTextoBotao]= useState('Cadastrar');

useEffect(() => {
  axios.get('http://127.0.0.1:8000/jogadores')
    .then(resposta => {
      setJogadorList(resposta.data); // Preenche a lista
    })
    .catch(error => console.log(error));
}, []);

const adicionaJogador =(jogador) => {
  axios.post('http://127.0.0.1:8000/jogadores', jogador)
    .then(resposta => {
      alert(resposta);
    })
    .catch((error) => {
      console.log(error)
    })
}

  


const  atualizaJogador = (jogador) => {
 axios.put(`http://127.0.0.1:8000/${jogadorId}`, jogador)
  .then(resposta =>{
    alert("jogador Atualizado Com Sucesso")
  })
.catch((error) => {
  console.log(error);
})
  }
 
  const adicionaAtualizaJogador = () => {
  const jogador = {
    'jogador_nome': jogadorNome,
    'jogador_idade': jogadorIdade,
    'jogador_time': jogadorTime
  };

  if (jogadorId !== '') {
    atualizaJogador(jogador);
  } else {
    // CHAME A FUNÇÃO DE POST AQUI, NÃO A PRÓPRIA FUNÇÃO
    adicionaJogador(jogador); 
  }
};

  return (
    <div className='container'>
   <div
   className='mt-3 justify-content-center allgh-items-center mx-auto'
   style={{"width": "60vw", "backgroundcolor": "#ffffff"}}

   >
    <h2 className='text-center text-white bg-success card mb-1'> 
      
       Gerenciamento De Jogadores

    </h2>
    <h6 className='card text-center text-white bg-success mb-2 pb-2'>
      Informações De Jogador
    </h6>
    <div className=' card-body text-center'>
      <h5 className='card text-center text-white bg-dark pb-1'> Cadastro Do Jogador</h5>
      <samp className='card-text'>

        <input 
        onChange = { evento => setJogadorNome(evento.target.value)}
        value={jogadorNome}
        className='mb-2 form-control' placeholder=' Informe o Nome'
        
        />


        <input
        onChange = { evento => setJogadorIdade(evento.target.value)}
        value={jogadorIdade}
         className='mb-2 form-control' placeholder=' Informe  a Idade'
         />

        <input
        onChange = { evento => setJogadorTime(evento.target.value)}
        value={jogadorTime}
        className='mb-2 form-control' placeholder=' Informe o Time'
        />

        <button 
        onClick={adicionaAtualizaJogador}
         className='btn btn-outline-success mb-4'>
          
         {textoBotao}
         </button>

      </samp>
      <h5 className='card text-center text-white bg-dark mb-4 pb-1'>Lista De Jogadores</h5>
        <div>
          <JogadorList jogadorList={jogadorList} 
          setJogadorId={setJogadorId}
          setJogadorNome={setJogadorNome}
          setJogadorIdade={setJogadorIdade}
          setJogadorTime={setJogadorTime}
          setTextoBotao={setTextoBotao}
          />
        </div>

    </div>
    <h6 className='card text-center text-light bg-success  py-1'>&copy; CodeTI - 2026 </h6>


   </div>

    </div>
  );
}

export default App;
