import { useState } from "react";
import "./App.css";

function App() {
  let [height, setHeight] = useState(0);
  let [weight, setWeight] = useState(0);
  const [result, setResult] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (height > 0 && weight > 0){
      setResult(Number(Number(weight) / Number(height / 100) ** 2).toFixed(2));
    }
  };

  return (
    <>
      <div className="container">
        <div className="first-content">
          <h1>Índice de Massa Corpórea</h1>
          <h2>
            Preencha o formulário com as informações solicitadas e compare com
            os índices.
          </h2>
          <form className="input-container" onSubmit={handleSubmit}>
            <span>Altura(cm)</span>
            <input
              type="number"
              name="height"
              id="height"
              onChange={(e) => setHeight(e.target.value)}
              value={height}
            />
            <span>Peso(kg)</span>
            <input
              type="number"
              name="weight"
              id="weight"
              onChange={(e) => setWeight(e.target.value)}
              value={weight}
            />
            <p>
              O peso e altura do paciente devem ser arredondados
              <br /> para melhor funcionamento da ferramenta
            </p>
            <button>Enviar</button>
          </form>
        </div>
        <div className="second-content">
          <h1>Resultado</h1>
          <h1>{result}</h1>
          {result > 1 && result < 16.0 ? <p>Abaixo do Peso (Severo)<br/> <b>abaixo 16</b></p> : ""}
          {result > 16.0 && result < 16.9 ? <p>Abaixo do Peso (Moderado)<br/> <b>de 16,0 até 16,9</b></p> : ""}
          {result > 17.0 && result < 18.4 ? <p>Abaixo do Peso (Leve)<br/> <b>de 17,0 até 18,4</b></p> : ""}
          {result > 18.5 && result < 24.9 ? <p>Normal/Eutrófico<br/> <b>de 18,5 até 24,9</b></p> : ""}
          {result > 25.0 && result < 30.0 ? <p>Pré-Obesidade / Sobrepeso<br/> <b>de 25,0 até 29,9</b></p> : ""}
          {result > 30.01 && result < 34.9 ? <p>Obesidade Grau I<br/> <b>de 30,0 até 34,9</b></p> : ""}
          {result > 34.9 && result < 39.9 ? <p>Obesidade Grau II<br/> <b>de 35,0 até 39,9</b></p> : ""}
          {result > 40 ? <p>Obesidade Grau III<br/> <b>40 ou acima</b></p> : ""}
          <div className="information">
            <span>
              Abaixo do peso <br /> &#60; 18,5
            </span>
            <span>
              Peso saudável <br />
              18,5 a 24,9
            </span>
            <span>
              Sobrepeso <br /> 25,0 a 30,0
            </span>
            <span>
              Obeso <br /> 30,1 a 39,9
            </span>
            <span>
              Obeso mórbido <br /> &gt; 40
            </span>
          </div>
          <span className="calculation">
            O IMC é calculado dividindo o peso (em kg) pela altura ao <br />{" "}
            quadrado (em m), de acordo com a seguinte fórmula:
            <br />
            IMC = peso / (altura x altura).
          </span>
        </div>
      </div>
    </>
  );
}

export default App;
