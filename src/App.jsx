import { useState } from 'react';
import './App.css'

function App() {
  var nome = "Emerson";
  var sobrenome = "teste";
  
  const [name, setName] = useState()
  const [sobrenomes, setSobrenome] = useState()
  

  function mudarNome(event){
    nome = event.target.value;
    setName(event.target.value)
  }

  function addSobrenome(event){
    sobrenome = event.target.value;
    setSobrenome(event.target.value)
  }

  return (
    <>
      <p>Informe seu nome</p>
      <input type="text" onChange={mudarNome}/>
      <p>Informe seu sobrenome</p>
      <input type="text" onChange={addSobrenome}/>
      <p>{nome}</p>
      <p>Agora via useState: <br /> Nome: <br /> {name}</p>
      <p>Sobrenome: <br /> {sobrenomes}</p>
    </>
  )
}

export default App;