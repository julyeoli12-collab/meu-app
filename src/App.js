import { useEffect, useState } from "react";
import "./App.css";
import minhaImagem from "./assets/20250411_063755.jpg";

function App() {
  const [dataAtual, setDataAtual] = useState("");

  const projetos = [
    {
      nome: "Flow Carga",
      descricao: "Esse sistema permitir que o usuário compartilhe sua localização em tempo real com contatos selecionados, em situações de segurança, trajeto rotineiro ou emergência",
      link: "#"
    },
    {
      nome: "Comecio livre",
      descricao: "Um sistema voltado para que revendedoras multimarcas em produtos para a beleza em geral coloquem seus produtos exportos na intenet assim criando um ecosistema de venda totalmente online",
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
          <p>Olá, meu nome é Júlia e sou revendedora multimarcas de perfumaria e maquiagem.
Sou apaixonada pelo o universo da beleza e trabalho ajudando minhas (os) clientes a realçarem sua autoestima e beleza com produtos de qualidade das melhores marcas do mercado.
Meu compromisso é oferecer produtos originais, e variáveis, sempre com um atendimento próximo e de confiança
E também aluna do curso de tecnologia em sistema para internet.
</p>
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