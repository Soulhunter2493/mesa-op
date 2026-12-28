// Personagens da mesa. Para incluir outro, copie um bloco e ajuste.
// id: só letras minúsculas, sem acento (vira parte do link).
// artes: imagens na pasta img/. A primeira é a padrão.
// cor: cor de destaque do card.
// enquadramento: ponto da arte que fica no centro do recorte.
// zoom: 1 = arte inteira; maior = mais perto do rosto.
// recurso: barra do perfil. Executor = { tipo: "impeto" }, Analista = { tipo: "analise" }.
//   O tamanho segue o nível (Ímpeto 5, ou 7 no nível 6+; Análise máx. 4, ou 6 no nível 6+).
//   gastos: gastos extras de Ímpeto só daquele personagem.
// Uma arte pode ter enquadramento e zoom próprios (veja o carcará do Lázaro).
window.PERSONAGENS = [
  {
    id: "icaro",
    nome: "Ícaro Montenegro",
    sub: "Vigilante · Musicista · Necroacústico",
    nivel: 3, pvMax: 16, pdMax: 18,
    cor: "#8b3fd9",
    artes: [
      { id: "sem", nome: "Sem máscara", arquivo: "img/icaro-sem.webp" },
      { id: "com", nome: "Com máscara", arquivo: "img/icaro-com.webp" }
    ],
    enquadramento: "50% 8%", zoom: 1.6
  },
  {
    id: "arthur",
    nome: "Arthur Voss",
    sub: "Executor · Ferreiro de Guerra",
    nivel: 3, pvMax: 22, pdMax: 10,
    cor: "#c8692a",
    recurso: { tipo: "impeto" },
    artes: [ { id: "retrato", nome: "Retrato", arquivo: "img/arthur.webp" } ],
    enquadramento: "58% 0%", zoom: 1.25
  },
  {
    id: "diana",
    nome: "Diana Rockfeller",
    sub: "Analista · Médica Herbalista",
    nivel: 3, pvMax: 15, pdMax: 15,
    cor: "#d4a72c",
    recurso: { tipo: "analise" },
    artes: [ { id: "retrato", nome: "Retrato", arquivo: "img/diana.webp" } ],
    enquadramento: "45% 12%", zoom: 1.6
  },
  {
    id: "victor",
    nome: "Victor Gravoos",
    sub: "Vigilante · Mestre da Dimensão Espelhada",
    nivel: 3, pvMax: 16, pdMax: 16,
    cor: "#9aa3b5",
    artes: [ { id: "retrato", nome: "Retrato", arquivo: "img/victor.webp" } ],
    enquadramento: "48% 12%", zoom: 1.6
  },
  {
    id: "lazaro",
    nome: "Lázaro Kessler",
    sub: "Executor · Atirador de Elite",
    nivel: 3, pvMax: 15, pdMax: 17,
    cor: "#c4202f",
    recurso: { tipo: "impeto", gastos: [ { n: 5, nome: "Sangria" } ] },
    artes: [
      { id: "retrato", nome: "Retrato", arquivo: "img/lazaro.webp" },
      { id: "carcara", nome: "O carcará", arquivo: "img/lazaro-carcara.webp", enquadramento: "72% 14%", zoom: 1.5 }
    ],
    enquadramento: "47% 16%", zoom: 1.6
  }
];
