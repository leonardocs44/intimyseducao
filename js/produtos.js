/* =====================================================================
   LISTA DE PRODUTOS DA INTIMY SEDUÇÃO  (a única lista do site)
   ---------------------------------------------------------------------
   PEÇA NOVA:  1) coloque a foto na pasta imagens/
               2) copie uma linha abaixo e troque os campos.
   PEÇA ACABOU: apague a linha (ou mude ativo:true para ativo:false).
               A foto pode ficar na pasta, não atrapalha.

   Campos:
   nome       nome da peça, como aparece no site e na mensagem do WhatsApp
   categoria  "Moda Praia" | "Maiôs" | "Saídas e Tricô" | "Lingerie" | "Bem-estar íntimo"
   foto       arquivo na pasta imagens/
   novidade   true = selo "Novidade"
   heroi      true = selo "Mais procurada" (escolha da Gisele, sem número)
   carrossel  true = entra no carrossel do topo. Só peça COM modelo e com recorte sem fundo.
   recorte    arquivo .webp sem fundo na pasta recortes/ (só para carrossel:true)
   video      arquivo na pasta videos/ com o provador da peça (opcional)
   comoVeste  frase curta sobre o caimento (opcional)
   combine    nomes de outras peças da lista que combinam (opcional)
   codigo     só para "Bem-estar íntimo": código que vai na mensagem no lugar do nome
              (a peça aparece sem foto, só nome e código)
   ativo      false esconde a peça sem apagar a linha

   Preço e tamanhos são SEMPRE sob consulta. Não existe campo de preço.
   ===================================================================== */
const PRODUTOS = [
  { nome: "Biquíni Cortininha Azul Royal", categoria: "Moda Praia", foto: "biquini-azul-royal.jpg",
    recorte: "azul-royal.webp", carrossel: true, novidade: true, ativo: true,
    comoVeste: "Cortininha azul royal com amarração, cor que destaca no bronze.",
    combine: ["Saída Curta Drapeada Marrom", "Shorts em Crochê"] },

  { nome: "Biquíni Cortininha Limões", categoria: "Moda Praia", foto: "biquini-limoes.jpg",
    recorte: "limoes.webp", carrossel: true, novidade: true, ativo: true,
    comoVeste: "Estampa de limões em fundo branco, cara do verão. Foto ilustrativa em modelo.",
    combine: ["Saída Curta Drapeada Marrom", "Shorts em Crochê"] },

  { nome: "Biquíni Dourado com Viés Vinho", categoria: "Moda Praia", foto: "biquini-dourado-vinho.jpg",
    recorte: "dourado-vinho.webp", carrossel: true, novidade: true, ativo: true,
    comoVeste: "Dourado acetinado com viés vinho, brilho elegante. Foto ilustrativa em modelo.",
    combine: ["Saída Curta Drapeada Marrom", "Shorts em Crochê"] },

  { nome: "Biquíni Margaridas", categoria: "Moda Praia", foto: "biquini-margaridas.jpg",
    recorte: "margaridas.webp", carrossel: true, novidade: true, ativo: true,
    comoVeste: "Margaridas brancas no fundo preto, clássico e delicado. Foto ilustrativa em modelo.",
    combine: ["Saída Curta Drapeada Marrom", "Shorts em Crochê"] },

  { nome: "Biquíni Amarelo com Viés Verde", categoria: "Moda Praia", foto: "biquini-amarelo-verde.jpg",
    recorte: "amarelo-verde.webp", carrossel: true, novidade: true, ativo: true,
    comoVeste: "Amarelo vivo com viés verde, energia de verão. Foto ilustrativa em modelo.",
    combine: ["Saída Curta Drapeada Marrom", "Shorts em Crochê"] },

  { nome: "Biquíni Onça Rosa", categoria: "Moda Praia", foto: "biquini-onca-rosa.jpg",
    recorte: "onca-rosa.webp", carrossel: true, novidade: true, ativo: true,
    comoVeste: "Oncinha rosa no fundo branco, divertida e feminina. Foto ilustrativa em modelo.",
    combine: ["Saída Curta Drapeada Marrom", "Shorts em Crochê"] },

  { nome: "Biquíni Floral Rosa", categoria: "Moda Praia", foto: "biquini-floral-rosa.jpg",
    recorte: "floral-rosa.webp", carrossel: true, novidade: true, ativo: true,
    comoVeste: "Floral rosa pink, romântico e bem verão. Foto ilustrativa em modelo.",
    combine: ["Saída Curta Drapeada Marrom", "Shorts em Crochê"] },

  { nome: "Biquíni Preto de Amarração", categoria: "Moda Praia", foto: "biquini-preto-amarracao.jpg",
    recorte: "preto-amarracao.webp", carrossel: true, novidade: true, ativo: true,
    comoVeste: "Preto clássico com amarração lateral ajustável. Foto ilustrativa em modelo.",
    combine: ["Saída Curta Drapeada Marrom", "Shorts em Crochê"] },

  { nome: "Biquíni Preto Lateral Larga", categoria: "Moda Praia", foto: "biquini-preto-lateral-larga.jpg",
    recorte: "preto-lateral-larga.webp", carrossel: true, novidade: true, ativo: true,
    comoVeste: "Preto com lateral larga, conforto e sustentação. Foto ilustrativa em modelo.",
    combine: ["Saída Curta Drapeada Marrom", "Shorts em Crochê"] },

  { nome: "Biquíni Brasil Azul e Amarelo", categoria: "Moda Praia", foto: "biquini-brasil.jpg",
    recorte: "brasil.webp", carrossel: true, novidade: true, ativo: true,
    comoVeste: "Azul com viés amarelo, espírito brasileiro.",
    combine: ["Saída Curta Drapeada Marrom", "Shorts em Crochê"] },

  { nome: "Saia em Tricô Vazado", categoria: "Saídas e Tricô", foto: "saia-trico-vazado.jpg",
    novidade: true, ativo: true,
    comoVeste: "Tricô vazado para usar sobre o biquíni. Cores: creme, vermelho e marrom.",
    combine: ["Biquíni Cortininha Azul Royal", "Biquíni Margaridas"] },

  { nome: "Biquíni Cortininha Vinho", categoria: "Moda Praia", foto: "biquini-cortininha-vinho.jpg",
    recorte: "vinho.webp", video: "provador-biquini-vinho.mp4", carrossel: false, heroi: true, novidade: true, ativo: true,
    comoVeste: "Cortininha clássico com amarração lateral: ajusta no corpo e valoriza o busto.",
    combine: ["Saída Curta Drapeada Marrom", "Saia Longa Transparente com Argola Dourada"] },

  { nome: "Maiô Rosa com Amarração Lateral", categoria: "Maiôs", foto: "maio-rosa-amarracao-lateral.jpg",
    recorte: "maio-rosa.webp", carrossel: false, heroi: true, novidade: true, ativo: true,
    comoVeste: "Maiô com amarração lateral que marca a cintura e alonga a silhueta.",
    combine: ["Calça em Tricô", "Shorts em Crochê"] },

  { nome: "Saída Curta Drapeada Marrom", categoria: "Saídas e Tricô", foto: "saida-curta-drapeada-marrom.jpg",
    recorte: "saida-marrom.webp", carrossel: false, heroi: true, ativo: true,
    comoVeste: "Drapeado que cai leve sobre o biquíni, da praia ao almoço.",
    combine: ["Biquíni Cortininha Vinho", "Biquíni Cortininha Floral Laranja"] },

  { nome: "Biquíni Vermelho com Saída Transparente", categoria: "Moda Praia", foto: "biquini-vermelho-saida-transparente.jpg",
    recorte: "vermelho.webp", carrossel: false, ativo: true,
    comoVeste: "Conjunto com saída transparente: look completo da areia ao pôr do sol.",
    combine: ["Saia Longa Transparente com Argola Dourada", "Shorts em Crochê"] },

  { nome: "Saia Longa Transparente com Argola Dourada", categoria: "Saídas e Tricô", foto: "saia-longa-transparente-argola-dourada.jpg",
    recorte: "saia-longa.webp", carrossel: false, ativo: true,
    comoVeste: "Transparência elegante com argola dourada na cintura, para usar sobre o biquíni ou o maiô.",
    combine: ["Biquíni Cortininha Vinho", "Maiô Rosa com Amarração Lateral"] },

  { nome: "Calça em Tricô", categoria: "Saídas e Tricô", foto: "calca-trico-cores.jpg", novidade: true, ativo: true,
    comoVeste: "Tricô leve e vazado, para usar sobre o maiô ou o biquíni. Cores: creme, laranja, preto, marrom e branco.",
    combine: ["Maiô Rosa com Amarração Lateral", "Biquíni Cortininha Floral Laranja"] },

  { nome: "Biquíni Cortininha Floral Laranja", categoria: "Moda Praia", foto: "biquini-cortininha-floral-laranja.jpg", ativo: true,
    comoVeste: "Cortininha floral com amarração ajustável, cara do verão.",
    combine: ["Shorts em Crochê", "Saída Curta Drapeada Marrom"] },

  { nome: "Shorts em Crochê", categoria: "Saídas e Tricô", foto: "shorts-croche-cores.jpg", novidade: true, ativo: true,
    comoVeste: "Crochê para usar sobre o biquíni ou com top. Cores: creme, preto, terracota e branco.",
    combine: ["Biquíni Cortininha Floral Laranja", "Maiô Rosa com Amarração Lateral"] },

  /* Exemplo de bem-estar íntimo (sem foto, só nome e código). Tire o "//" para usar:
  { nome: "Nome do produto", categoria: "Bem-estar íntimo", codigo: "BE-01", ativo: true },
  */
];
