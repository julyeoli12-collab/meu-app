import { useEffect, useState } from "react";
import "./App.css";
import minhaImagem from "./assets/20250411_063755.jpg";

function App() {
  const [dataAtual, setDataAtual] = useState("");

  const projetos = [
    {
      nome: "caminhoes",
      descricao: "Descrição do projeto 10000",
      link: "#"
    },
    {
      nome: "Projeto 2",
      descricao: "Descrição do projeto 2",
      link: "#"
    },
    {
      nome: "Projeto 3",
      descricao: "Descrição do projeto 3",
      link: "#"
    }
  ];

  function Projetos(projetos) {
  return (
    <div className="container">
      {projetos.map((projeto, index) => (
        <div className="card" key={index}>
          <h3>{projeto.nome}</h3>
          <p>{projeto.descricao}</p>
          <a href={projeto.link}>Ver projeto</a>
        </div>
      ))}
    </div>
  );
}
  useEffect(() => {
    const hoje = new Date();
    setDataAtual(hoje.toLocaleDateString("pt-BR"));
  }, []);

  return (
    <>
      <header>
        <nav>
          <ul className="menu">
            <li></li>
            <li><a href="#sobre">Sobre mim</a></li>
            <li><a href="#projetos">Meus Projetos</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <section>
          <img src={minhaImagem} alt="minha imagem" width="200" />
        </section>

        <section id="sobre">
          <h1>Sobre mim</h1>
          <p>Sou desenvolvedor iniciante aprendendo HTML, CSS</p>
        </section>

        <section style={{ display: "flex", justifyContent: "center" }}>
          <div className="card">
            <p>nome</p>
            <p>Julia</p>
          </div>

          <div className="card">
            <p>email</p>
            <p>julyeoli12@gmail.com</p>
          </div>
        </section>

        <section id="projetos">
          <h1>Meus Projetos</h1>
          <div id="lista_projetos">
           {Projetos(projetos)}
          </div>
        </section>
      </main>

      <footer>
        <p>{dataAtual}</p>
      </footer>
    </>
  );
}

export default App;