import {useState} from "react"

export function App() {
  const [numero1, setnumero1] = useState(0)
  const [numero2, setnumero2] = useState(0)
  const [resultado, setresultado] = useState(0)

  function somar(e) {
    e.preventDefault()
    setresultado(numero1 + numero2)
  }

  return (
    <main>
      <form action="">
        <input type="number" placeholder="Número 1" onChange={(e)=> setnumero1 (e.target.valueAsNumber)} />
        <input type="number" placeholder="Número 2" onChange={(e)=> setnumero2 (e.target.valueAsNumber)} />

        <button onClick={somar}>Somar</button>
      </form>

      <p>Resultado: {resultado} </p>
    </main>
  )
}