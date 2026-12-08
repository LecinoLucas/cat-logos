// ── Como editar ─────────────────────────────────────────────
// Nova oferta: ponha a foto (formato em pé, 9:16) em img/ofertas/ e uma miniatura em img/ofertas/t/, e inclua uma linha abaixo.
// top:true → aparece na rolagem da tela inicial (na ordem desta lista).
// cat      → categoria (precisa existir em CATEGORIES).
// VÍDEO: {cat:"box-bau",top:true,video:"nome.mp4",img:"nome.jpg",name:"Vídeo: ...",wa:"Box Baú"}
//         → o vídeo vai em img/ofertas/ (mp4, até ~20 MB) e a imagem de capa (img) em img/ofertas/ + miniatura em img/ofertas/t/.
// pos      → (opcional) enquadramento da foto, ex.: "50% 30%".
// Atendentes: quando a pessoa toca em qualquer botão de WhatsApp, abre uma janelinha para escolher com quem falar.
// numero = DDI + DDD + número (só dígitos) · foto = caminho da imagem em img/atendentes/ (opcional; sem foto aparece a inicial)
// Quem estiver sem número fica escondido; com um só atendente, o WhatsApp abre direto.
window.ATENDENTES = [
  {nome:"Vanuza",   numero:"556232152561", foto:""},
  {nome:"Cleonice", numero:"5562981310293", foto:""}
];
// ── Dados da loja ──  (campos vazios ficam escondidos no site)
window.STORE = {
  marca: "apioneira",              // nome na logo (a logo oficial no Instagram está escrita "apioneira")
  instagram: "pioneiracolchoes",   // sem o @
  endereco: "",                    // ex.: "Av. Exemplo, 123 - Centro, Cidade - UF"
  mapa: "",                        // (opcional) link do Google Maps; se vazio, é gerado pelo endereço
  horario: "",                     // ex.: "Seg a Sex 8h–18h · Sáb 8h–13h"
  entrega: "",                     // ex.: "Entregamos em Goiânia e região"
  telefone: "556232152561",        // ex.: "5562999999999" (DDI+DDD+número) para o botão Ligar
  validade: "31/12",               // aparece na página "A Pioneira": "Ofertas de Black Friday válidas até 30/11"
  soBlack: false,                   // true = o site mostra só a Black Friday (esconde Box Gold, Camas, Bicamas etc.). Mude para false para liberar o catálogo da loja.
  botao: "WhatsApp",      // texto do botão de WhatsApp nas ofertas (o mesmo em todas as telas)
  // Textos da capa de abertura (deixe "" para esconder uma linha)
  periodo: "Natal Pioneira 2026",
  destaque: "",
  capaVideo: "natal-capa.mp4",   // vídeo da capa (img/ofertas/)
  subtitulo: ""
};
// Vitrine da tela inicial ("O que você procura?"): cartões com foto. cats = junta várias categorias; sem cats = categoria existente.
window.VITRINE = [
  {key:"colchao",name:"Colchões",cover:"natal-colchao-box-presidencially-queen.jpg",pos:"50% 40%"},
  {key:"cabeceiras",name:"Cabeceiras",cover:"natal-cabeceira-dueto-queen.jpg",pos:"50% 30%"},
  {key:"camas",name:"Camas",cover:"natal-molas-bicama-cabeceira-solteirao.jpg",pos:"50% 40%"}
];
window.CATEGORIES = [
  // group: título da seção na tela de categorias. Sem "cover" = categoria sem fotos ainda (aparece como "Em breve").
  // Para ativar uma categoria: ponha as fotos em img/ofertas/ (+ miniatura em img/ofertas/t/), use cat:"<key>" nos produtos e, se quiser, defina cover.
  {group:"Black Friday",black:true,key:"box-bau",name:"Baús",cover:"box-queen.jpg"},
  {group:"Black Friday",black:true,key:"colchao-bau",name:"Colchão + Box Baú",cover:"molas-bau-solteiro-solteirao.jpg"},
  {group:"Black Friday",black:true,key:"colchao",name:"Colchões",cover:"sealy-miami.jpg"},
  {group:"Black Friday",black:true,key:"tricama",name:"Tricama 3 em 1",cover:"tricama-promo.jpg",pos:"50% 30%"},
  {group:"Black Friday",black:true,key:"mesas",name:"Mesas de cabeceira",cover:"video-mesas-cabeceira.jpg",pos:"50% 40%"},
  {group:"Black Friday",black:true,key:"cama-posta",name:"Roupas de cama",cover:"coord-azul-solteiro.jpg",pos:"50% 35%"},
  {group:"Black Friday",black:true,key:"travesseiros",name:"Travesseiros",cover:"travesseiro-pluma.jpg",pos:"50% 30%"},
  {group:"Black Friday",black:true,key:"cabeceiras",name:"Cabeceiras",cover:"cabeceiras-pronta-entrega-1.jpg",pos:"50% 20%"},
  {group:"Black Friday",black:true,key:"camas",name:"Bicama",cover:"bicama-casal.jpg",pos:"50% 30%"},

  {group:"Camas",key:"bicamas-loja",name:"Bicamas",cover:"bicamas-03.jpg",pos:"50% 50%"},
  {group:"Camas",key:"camas-loja",name:"Camas",cover:"camas-08.jpg",pos:"50% 50%"},

  {group:"Box",key:"box-gold",name:"Box Gold",cover:"box-gold-10.jpg",pos:"50% 62%"},
  {group:"Box",key:"box-tradicional",name:"Box Tradicional",cover:"box-trad-1.jpg",pos:"50% 45%"},

  {group:"Marcas",key:"king-koil",name:"King Koil",cover:"kingkoil-queen.jpg",black:true},
  {group:"Marcas",key:"ecoflex",name:"Ecoflex"},
  {group:"Marcas",key:"inducol",name:"Inducol",cover:"inducol-hotelaria-solteiro.jpg",black:true},
  {group:"Marcas",key:"sealy",name:"Sealy",cover:"sealy-miami.jpg",black:true},
  {group:"Marcas",key:"simmons",name:"Simmons",cover:"simmons-casal.jpg",black:true},
  {group:"Marcas",key:"plumatex",name:"Plumatex"},
  {group:"Marcas",key:"probel",name:"Probel",cover:"probel-guarda-costas-king.jpg",black:true},
  {group:"Marcas",key:"herval",name:"Herval",cover:"herval-king.jpg",black:true},
  {group:"Marcas",key:"outras-marcas",name:"Outras marcas"},

  {group:"Complementos",key:"protetores",name:"Protetores"}
];
window.PRODUCTS = [
  {cat:"cabeceiras",top:true,img:"natal-cabeceira-dueto-queen.jpg",pbf:.41,med:["queen"],leg:"Cabeceira Dueto Linho Bege Real · Queen",preco:"R$ 699 no Pix",name:"Cabeceira Dueto Linho Bege Real Queen"},
  {cat:"camas",top:true,img:"natal-molas-bicama-cabeceira-solteirao.jpg",pbf:.41,med:["solteirao"],leg:"Colchão de molas + Bicama + Cabeceira · Solteirão",preco:"R$ 3.349 no Pix",name:"Colchão de molas + Bicama + Cabeceira Solteirão"},
  {cat:"colchao",top:true,img:"natal-colchao-box-presidencially-queen.jpg",pbf:.41,med:["queen"],leg:"Colchão + Box Presidencially Ice · Queen",preco:"R$ 4.693 no Pix",name:"Colchão + Box Presidencially Ice Queen"}
];
