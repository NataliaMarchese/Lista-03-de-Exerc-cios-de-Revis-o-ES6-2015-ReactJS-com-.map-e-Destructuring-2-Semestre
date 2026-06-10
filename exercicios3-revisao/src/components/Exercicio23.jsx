import Card from "./Card";

function Exercicio23() {
  const usuario = {
    nome: "Natalia",
    idade: 27,
  };

  const chave = "nome";

  const { [chave]: valor } = usuario;

  return (
    <Card titulo="Exercício 23">
      <p>{valor}</p>
    </Card>
  );
}

export default Exercicio23;