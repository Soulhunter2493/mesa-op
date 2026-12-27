// Personagens da mesa. Para incluir outro, copie um bloco e ajuste.
// id: só letras minúsculas, sem acento (vira parte do link).
// artes: imagens na pasta img/. A primeira é a padrão.
// cor: cor de destaque do card.
window.PERSONAGENS = [
  {
    id: "icaro",
    nome: "Ícaro Montenegro",
    sub: "Vigilante · Musicista · Necroacústico",
    nivel: 3,
    pvMax: 16,
    pdMax: 18,
    cor: "#8b3fd9",
    artes: [
      { id: "sem", nome: "Sem máscara", arquivo: "img/icaro-sem.webp" },
      { id: "com", nome: "Com máscara", arquivo: "img/icaro-com.webp" }
    ],
    enquadramento: "50% 8%",  // ponto da arte que fica no centro do recorte
    zoom: 1.6                 // 1 = arte inteira; maior = mais perto do rosto
  }
];
