/* feito-por-ewerton.js
   A caixinha "Site feito pelo Éwerton". Serve em qualquer projeto: copie este arquivo e cole antes do </body>

     <script src="feito-por-ewerton.js" defer></script>

   Ela usa a letra e as cores da página onde está. Se quiser mudar, na mesma linha:
     data-cor="#fac629"      cor do botão OK
     data-canto="direita"    sem isso, fica no canto esquerdo
     data-espera="14"        segundos até aparecer. Sem isso, 4

   Página com <html lang="en"> recebe o texto em inglês.

   O OK vale para sempre naquele projeto. Para abrir de novo, ponha data-feito-por em qualquer botão da página:
     <button data-feito-por>Site feito pelo Éwerton</button> */
(function () {
  "use strict";

  /* Mudou de telefone, e-mail ou frase? É só aqui. */
  const EU = {
    telefone: "(44) 99952-3969",
    email: ["ewertondasilva6117", "gmail.com"], // em dois pedaços: robô de spam procura o endereço inteiro
  };
  const TEXTOS = {
    pt: {
      titulo: "Site feito pelo Éwerton",
      frase: "Quer um do seu jeito ou igual? Me chama:",
      assunto: "Quero um site",
      recado: (site) => `Oi, Éwerton! Vi o site "${site}" e quero conversar sobre um para mim.`,
    },
    en: {
      titulo: "Site made by Éwerton",
      frase: "Want one your way, or just like it? Message me:",
      assunto: "I want a website",
      recado: (site) => `Hi, Éwerton! I saw the site "${site}" and want to talk about one for me.`,
    },
  };

  const opcoes = document.currentScript ? document.currentScript.dataset : {};
  const espera = (Number(opcoes.espera) || 4) * 1000; // quanto a página fica sozinha antes de ela aparecer

  /* No GitHub Pages todos os projetos dividem a mesma memória. Com a pasta no nome,
     o OK dado em um não esconde a caixinha nos outros. */
  const pasta = location.hostname.endsWith(".github.io") ? location.pathname.split("/")[1] : "";
  const CHAVE = `feito-por-ewerton:${pasta}`;
  const jaDeuOk = () => {
    try {
      return !!localStorage.getItem(CHAVE);
    } catch {
      return false;
    }
  };
  const guardarOk = () => {
    try {
      localStorage.setItem(CHAVE, "ok");
    } catch {
      /* navegador sem memória: ela só volta na próxima visita */
    }
  };

  /* cores -------------------------------------------------------------
     Qualquer cor do CSS vira números pintando um pixel dela. */
  function numeros(cor) {
    const tela = document.createElement("canvas");
    tela.width = tela.height = 1;
    const c = tela.getContext("2d");
    c.fillStyle = cor;
    c.fillRect(0, 0, 1, 1);
    return c.getImageData(0, 0, 1, 1).data;
  }
  const luz = (cor) =>
    [...numeros(cor)]
      .slice(0, 3)
      .map((v) => v / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
      .reduce((soma, v, i) => soma + v * [0.2126, 0.7152, 0.0722][i], 0);
  const contraste = (a, b) => {
    const [maior, menor] = [luz(a), luz(b)].sort((x, y) => y - x);
    return (maior + 0.05) / (menor + 0.05);
  };
  const legivel = (fundo) =>
    contraste(fundo, "#111") > contraste(fundo, "#fff") ? "#111" : "#fff";

  function coresDaPagina() {
    const estilos = [document.body, document.documentElement].map((e) => getComputedStyle(e));
    const pintado = estilos.find((e) => numeros(e.backgroundColor)[3] > 200);
    const papel = pintado ? pintado.backgroundColor : "#fff";
    const texto = estilos[0].color;
    const tinta = contraste(papel, texto) >= 7 ? texto : legivel(papel);
    const botao = opcoes.cor || tinta;
    return { papel, tinta, botao, "no-botao": opcoes.cor ? legivel(botao) : papel };
  }

  /* a caixinha ---------------------------------------------------------
     Fica numa sombra (shadow DOM): o CSS do projeto não mexe nela e o dela não mexe no projeto. */
  const casa = document.createElement("feito-por");
  const raiz = casa.attachShadow({ mode: "open" });
  raiz.innerHTML = `
    <style>
      .caixa {
        position: fixed;
        z-index: 2147483000;
        bottom: calc(16px + env(safe-area-inset-bottom, 0px));
        left: 16px;
        box-sizing: border-box;
        width: min(360px, 100vw - 24px);
        max-height: calc(100vh - 24px);
        overflow: auto;
        padding: 12px 16px 14px;
        border: 2px solid var(--tinta);
        border-radius: 6px;
        background: var(--papel);
        color: var(--tinta);
        font-size: 16px;
        font-style: normal;
        font-weight: 400;
        line-height: 1.35;
        letter-spacing: normal;
        text-align: left;
        text-transform: none;
        box-shadow: 0 16px 36px rgba(0, 0, 0, 0.24);
        animation: chega 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      .direita { left: auto; right: 16px; }
      .saindo { opacity: 0; transform: translateY(10px); transition: 0.18s ease-in; }
      .titulo { margin: 0; padding-bottom: 8px; border-bottom: 4px solid; font-size: 21px; font-weight: 800; line-height: 1.12; }
      .frase { margin: 8px 0 7px; }
      table { width: 100%; border-collapse: collapse; }
      tr { border-top: 1px solid; }
      tr:last-child { border-bottom: 1px solid; }
      th { padding: 0 12px 0 0; font-size: 15px; font-weight: 700; text-align: left; }
      td { padding: 0; text-align: right; overflow-wrap: anywhere; }
      a { display: block; padding: 9px 0; color: inherit; font-size: 15px; text-decoration: underline; text-underline-offset: 3px; }
      button {
        display: block;
        width: 100%;
        min-height: 42px;
        margin: 12px 0 0;
        padding: 0;
        border: 0;
        border-radius: 4px;
        background: var(--botao);
        color: var(--no-botao);
        font-family: inherit;
        font-size: 16px;
        font-weight: 700;
        cursor: pointer;
      }
      a:hover { text-decoration-thickness: 2px; }
      button:hover { filter: brightness(0.92); }
      a:focus-visible, button:focus-visible { outline: 3px solid var(--tinta); outline-offset: 2px; }
      @keyframes chega { from { opacity: 0; transform: translateY(16px); } }
      @media (max-width: 480px) {
        .caixa, .direita { left: 12px; right: 12px; bottom: calc(12px + env(safe-area-inset-bottom, 0px)); width: auto; }
      }
      @media (max-width: 380px) { th, a { font-size: 14px; } th { padding-right: 8px; } }
      @media (prefers-reduced-motion: reduce) {
        .caixa { animation: none; }
        .saindo { transition: none; }
      }
      @media print { .caixa { display: none; } }
    </style>
    <div role="status"></div>`;
  const vaga = raiz.querySelector("div");
  let voltarPara = null; // quem abriu pelo botão da página recebe o foco de volta

  function abrir() {
    if (vaga.firstElementChild) return;
    const idioma = document.documentElement.lang.slice(0, 2).toLowerCase() === "en" ? "en" : "pt";
    const texto = TEXTOS[idioma];
    const recado = encodeURIComponent(texto.recado(document.title || location.hostname));
    const zap = `https://wa.me/55${EU.telefone.replace(/\D/g, "")}?text=${recado}`;
    const [antes, depois] = EU.email;
    const carta = `mailto:${antes}@${depois}?subject=${encodeURIComponent(texto.assunto)}&body=${recado}`;
    vaga.innerHTML = `
      <div class="caixa ${opcoes.canto === "direita" ? "direita" : ""}">
        <p class="titulo">${texto.titulo}</p>
        <p class="frase">${texto.frase}</p>
        <table>
          <tr><th scope="row">WhatsApp</th><td><a href="${zap}" target="_blank" rel="noopener">${idioma === "en" ? "+55 " : ""}${EU.telefone}</a></td></tr>
          <tr><th scope="row">E-mail</th><td><a href="${carta}">${antes}<wbr>@${depois}</a></td></tr>
        </table>
        <button type="button">OK</button>
      </div>`;
    Object.entries(coresDaPagina()).forEach(([nome, cor]) =>
      vaga.firstElementChild.style.setProperty(`--${nome}`, cor)
    );
  }

  function fechar() {
    const caixa = vaga.firstElementChild;
    if (!caixa) return;
    guardarOk();
    caixa.classList.add("saindo");
    setTimeout(() => caixa.remove(), 200);
    if (voltarPara) voltarPara.focus({ preventScroll: true });
    voltarPara = null;
  }

  vaga.addEventListener("click", (ev) => {
    if (ev.target.closest("button")) fechar();
  });
  vaga.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") fechar();
  });
  document.addEventListener("click", (ev) => {
    const botao = ev.target.closest && ev.target.closest("[data-feito-por]");
    if (!botao) return;
    ev.preventDefault();
    abrir();
    voltarPara = botao;
    raiz.querySelector("button").focus({ preventScroll: true });
  });

  function comecar() {
    if (document.querySelector("feito-por")) return; // o arquivo entrou duas vezes na página
    document.body.append(casa);
    if (!jaDeuOk()) setTimeout(abrir, espera);
  }
  if (document.body) comecar();
  else document.addEventListener("DOMContentLoaded", comecar);
})();
