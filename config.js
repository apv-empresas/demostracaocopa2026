// ============================================================
//  CONFIG.JS — Jogos do Brasil | Configurações Centrais
//  Edite aqui todas as informações da campanha sem tocar no
//  restante do código.
// ============================================================

const CONFIG = {

  // ----------------------------------------------------------
  // IDENTIDADE DA CAMPANHA
  // ----------------------------------------------------------
  campanha: {
    nome: "MOVA COPA 2026",
    subtitulo: "Campanha pronta para negócios locais",
    slogan: "Transforme os Jogos do Brasil em pedidos, reservas e faturamento extra",
    descricao: "Uma campanha digital pronta para bares, restaurantes, pizzarias, hamburguerias e deliverys venderem mais antes, durante e depois dos jogos.",
    logoPath: "img/logo02.png",
    logoUrl: "",
  },

  // ----------------------------------------------------------
  // TIPO DE CAMPANHA
  // "delivery" | "bar" | "hibrida"
  // ----------------------------------------------------------
  tipoCampanha: "hibrida",

  // ----------------------------------------------------------
  // BOTÃO VER CARDÁPIO
  // Aparece logo abaixo dos botões do cabeçalho/hero
  // e também no CTA final.
  // ----------------------------------------------------------
  cardapio: {
    enabled: true,
    texto: "🍽️ Ver demonstração do cardápio",
    url: "https://movanegocios.github.io/menucopa/",
  },

  // ----------------------------------------------------------
  // BOTÕES PRINCIPAIS DO HERO
  // ----------------------------------------------------------
  botoes: {
    primario: {
      texto: "Quero essa campanha no meu negócio",
      acao: "whatsapp",
      link: "",
      scroll: "#campanha",
      mensagemWhatsApp: "Olá! Vi a demonstração da campanha MOVA para os Jogos do Brasil e quero saber como ela funcionaria no meu negócio.",
    },
    secundario: {
      texto: "Ver como funciona",
      acao: "scroll",
      link: "",
      scroll: "#duvidas-e-objecoes",
    },
  },

  // ----------------------------------------------------------
  // WHATSAPP
  // Coloque DDI + DDD + número, sem espaços ou símbolos.
  // Exemplo: 5541999999999
  // ----------------------------------------------------------
  whatsapp: {
    numero: "5511916072188",
    mensagem: "Olá! Vi a campanha MOVA para os Jogos do Brasil e quero saber os planos para meu negócio.",
    tooltip: "Quer vender mais nos jogos? Chame aqui.",
  },

  // ----------------------------------------------------------
  // VELOCIDADE DO CARROSSEL SUPERIOR
  // Controle simples da velocidade dos jogos no topo.
  // Quanto maior o número, mais lento.
  // Quanto menor o número, mais rápido.
  // Exemplo: 18 = rápido | 22 = equilibrado | 35 = lento
  // ----------------------------------------------------------
  carousel: {
    speedSeconds: 22,
    minSpeedSeconds: 12,
    maxSpeedSeconds: 60,
  },

  // ----------------------------------------------------------
  // TEMPO DE TROCA DOS CARDS ANIMADOS DO HERO
  // 3500 = 3,5 segundos
  // ----------------------------------------------------------
  cardsRotationMs: 3500,

  // ----------------------------------------------------------
  // SEÇÕES DO SITE
  // true = mostra | false = esconde
  // ----------------------------------------------------------
  secoes: {
    mostrarComoTorcer: true,
    mostrarCombos: true,
    mostrarRetirada: true,
    mostrarBar: true,
    mostrarBolao: true,
    mostrarBolaoMesa: true,
    mostrarReels: true,
    mostrarReservas: true,
    mostrarRoleta: true,
    mostrarPromocoes: true,
    mostrarDuvidasObjecoes: true,
    mostrarPotencializacao: true,
  },

  // ----------------------------------------------------------
  // JOGOS DO DIA — alimenta o carrossel do header e formulários
  // ----------------------------------------------------------
  jogos: [
    { partida: "Brasil x Marrocos", data: "13/06", hora: "19h" },
    { partida: "Brasil x Haiti", data: "19/06", hora: "21h" },
    { partida: "Brasil x Escócia", data: "24/06", hora: "19h" },

  ],

  // ----------------------------------------------------------
  // VÍDEO DE INTRODUÇÃO ESTILO NETFLIX
  // enabled: true = exibe introdução | false = pula direto
  // videoType: "youtube" | "external" | "local"
  // ----------------------------------------------------------
  intro: {
    enabled: false,
    videoType: "youtube",
    youtube: "dQw4w9WgXcQ",
    external: "",
    local: "video/intro.mp4",
    skipText: "Pular introdução →",
    durationMs: 8000,
  },

  // ----------------------------------------------------------
  // VÍDEO PRINCIPAL DO HERO / CABEÇALHO VISUAL
  // type: "youtube" | "external" | "local"
  // ----------------------------------------------------------
  video: {
    type: "local",
    youtube: "",
    external: "",
    local: "video/cabeçalho.mp4",
    poster: "",
  },

  // ----------------------------------------------------------
  // PASTAS LOCAIS PADRÃO DE MÍDIA
  // Use estas pastas para organizar arquivos do projeto.
  //
  // /imagem/ = capas, banners, imagens dos cards e previews.
  // /video/  = vídeos locais, reels, hero e introdução.
  //
  // IMPORTANTE:
  // O site continua aceitando links externos, YouTube e caminhos
  // antigos. Esta configuração apenas facilita usar arquivos por
  // pasta quando você informar "file", "imageFile" ou "videoFile".
  // ----------------------------------------------------------
  mediaFolders: {
    imagens: "imagem/",
    videos: "video/",
  },

  // ----------------------------------------------------------
  // MODELO DE MÍDIA PARA QUALQUER CARD
  //
  // Para imagem:
  // media: { type: "image", src: "img/foto.jpg" }
  //
  // Para YouTube:
  // media: { type: "youtube", src: "ID_DO_VIDEO" }
  //
  // Para vídeo local:
  // media: { type: "local", src: "video/arquivo.mp4", poster: "img/poster.jpg" }
  //
  // Para vídeo externo direto:
  // media: { type: "external", src: "https://site.com/video.mp4" }
  //
  // Para arquivo local usando pasta padrão:
  // media: { type: "image", file: "capa.webp" }       // busca em /imagem/
  // media: { type: "local", file: "reel.mp4" }        // busca em /video/
  // media: { type: "image", folder: "img/", file: "foto.webp" }
  // media: { type: "local", folder: "videos/", file: "video.mp4" }
  //
  // Para capas dos reels:
  // cover: { type: "image", src: "imagem/capa-reel.webp" }
  // cover: { type: "image", file: "capa-reel.webp" } // busca em /imagem/
  // ----------------------------------------------------------

  // ----------------------------------------------------------
  // CARDS ANIMADOS SOBRE O VÍDEO HERO
  // Todos aceitam imagem, vídeo local, externo ou YouTube.
  // ----------------------------------------------------------
  cards: [
    {
      titulo: "Combo Jogo Completo",
      texto: "Demonstração de oferta pronta para vender antes do jogo",
      selo: "🔥 Mais Vendido",
      media: {
        type: "image",
        src: "img/hamburguer_artesanal_01.webp",
      },
    },
    {
      titulo: "Delivery Inteligente",
      texto: "Pedido direto no WhatsApp com mensagem pronta",
      selo: "⚡ Rápido",
      media: {
        type: "image",
        src: "img/imagem_14.webp",
      },
    },
    {
      titulo: "Promoção da Copa",
      texto: "Ações para criar urgência e aumentar pedidos",
      selo: "🇧🇷 Exclusivo",
      media: {
        type: "image",
        src: "img/hamburguer_combo_batata_03.webp",
      },
    },
    {
      titulo: "Retirada com Desconto",
      texto: "Estratégia para reduzir fila e aumentar margem",
      selo: "⭐ Premium",
      media: {
        type: "image",
        src: "img/pizza_margherita_04.webp",
        poster: "",
      },
    },
    {
      titulo: "Kit Torcedor",
      texto: "Modelo de combo para grupos, famílias e delivery",
      selo: "🎁 Novidade",
      media: {
        type: "image",
        src: "img/combo_pizza_guarana.webp",
      },
    },
  ],

  // ----------------------------------------------------------
  // SEÇÃO: ESCOLHA COMO QUER TORCER
  // Todos os cards aceitam mídia.
  // Para abrir modal:
  // modal: "reserva"
  // modal: "bolao"
  // ----------------------------------------------------------
  formasTorcer: [
    {
      titulo: "Pedidos para casa",
      texto: "Mostre combos e ofertas para o cliente pedir antes da bola rolar, sem depender apenas de post solto.",
      icone: "🏠",
      acao: "whatsapp",
      botao: "Quero isso no meu delivery",
      mensagemWhatsApp: "Olá! Quero uma campanha com pedidos para casa e combos pelo WhatsApp no meu negócio.",
      media: {
        type: "image",
        src: "img/imagem_09.webp",
      },
    },
    {
      titulo: "Retirada no balcão",
      texto: "Crie uma oferta para o cliente pedir pelo WhatsApp, retirar na loja e economizar taxa de entrega.",
      icone: "🛍️",
      acao: "scroll",
      botao: "Ver estratégia de retirada",
      scroll: "#retire-e-ganhe",
      media: {
        type: "image",
        src: "img/imagem_02.webp",
      },
    },
    {
      titulo: "Reserva de mesa",
      texto: "Ideal para bares e restaurantes com telão que querem organizar mesas, grupos e horários antes do jogo.",
      icone: "🍻",
      acao: "scroll",
      botao: "Ver reserva inteligente",
      modal: "reserva",
      tipoEspecial: "reserva",
      scroll: "#reservas",
      media: {
        type: "image",
        src: "img/imagem_07.webp",
      },
    },
    {
      titulo: "Ação promocional",
      texto: "Use bolão promocional sem aposta em dinheiro para gerar interação, pedidos e retorno ao WhatsApp.",
      icone: "🏆",
      acao: "scroll",
      botao: "Ver bolão demonstrativo",
      modal: "bolao",
      tipoEspecial: "bolao",
      scroll: "#bolao-do-hexa",
      media: {
        type: "video",
        src: "video/reel-03.webm",
      },
    },
  ],

  // ----------------------------------------------------------
  // SEÇÃO: COMBOS DA COPA
  // Todos aceitam mídia.
  // ----------------------------------------------------------
  combos: [
    {
      titulo: "Combo Sofá da Copa",
      descricao: "Exemplo de combo pronto para vender no delivery antes do jogo.",
      precoOriginal: "R$ 89,90",
      precoPromocional: "R$ 69,90",
      selo: "Mais pedido",
      botao: "Quero um combo assim",
      mensagemWhatsApp: "Olá! Quero criar combos como este para vender nos Jogos do Brasil.",
      media: {
        type: "image",
        src: "img/imagem_10.webp",
      },
    },
    {
      titulo: "Combo Galera",
      descricao: "Modelo de oferta para grupos, mesas grandes, famílias e amigos assistindo juntos.",
      precoOriginal: "R$ 149,90",
      precoPromocional: "R$ 119,90",
      selo: "Para grupo",
      botao: "Quero vender para grupos",
      mensagemWhatsApp: "Olá! Quero uma campanha para vender combos para grupos nos Jogos do Brasil.",
      media: {
        type: "image",
        src: "img/imagem_11.webp",
      },
    },
    {
      titulo: "Combo Pré-Jogo",
      descricao: "Oferta para incentivar pedidos antecipados e reduzir correria no horário da partida.",
      precoOriginal: "R$ 79,90",
      precoPromocional: "R$ 59,90",
      selo: "Antes do jogo",
      botao: "Quero pedidos antecipados",
      mensagemWhatsApp: "Olá! Quero uma campanha para incentivar pedidos antecipados antes dos jogos.",
      media: {
        type: "image",
        src: "img/imagem_06.webp",
        poster: "img/combo-pre-jogo.jpg",
      },
    },
    {
      titulo: "Combo Gol do Brasil",
      descricao: "Modelo de promoção relâmpago para criar urgência, comentários e chamadas no WhatsApp.",
      precoOriginal: "",
      precoPromocional: "Oferta relâmpago",
      selo: "Gol do Brasil",
      botao: "Quero essa ação",
      mensagemWhatsApp: "Olá! Quero usar uma promoção relâmpago de gol no meu negócio.",
      media: {
        type: "image",
        src: "img/imagem_03.webp",
      },
    },
    {
      titulo: "Combo Retirada",
      descricao: "Estratégia para aumentar retirada no balcão, reduzir taxa de entrega e melhorar margem.",
      precoOriginal: "R$ 74,90",
      precoPromocional: "R$ 64,90",
      selo: "Retirada",
      botao: "Quero retirada com desconto",
      mensagemWhatsApp: "Olá! Quero criar uma campanha de retirada com desconto no meu negócio.",
      media: {
        type: "image",
        src: "img/combo_burgers_cerveja_02.webp",
      },
    },
  ],

  // ----------------------------------------------------------
  // SEÇÃO: RETIRE E GANHE
  // ----------------------------------------------------------
  retirada: {
    enabled: true,
    titulo: "Retire e Ganhe",
    texto: "Mostre ao cliente uma vantagem clara para pedir pelo WhatsApp e retirar no balcão: menos fila, mais agilidade e uma condição especial para aumentar sua margem.",
    botao: "Quero ativar retirada com desconto",
    cardapioTexto: "🍽️ Ver demonstração do cardápio",
    mensagemWhatsApp: "Olá! Quero ativar uma campanha de retirada com desconto no meu negócio.",
    beneficios: [
      {
        icone: "💸",
        titulo: "Aumente retirada",
        texto: "Leve mais clientes para retirar no balcão e reduza dependência de entrega.",
      },
      {
        icone: "🛵",
        titulo: "Melhore a margem",
        texto: "A retirada ajuda a reduzir custos e pode tornar a operação mais previsível.",
      },
      {
        icone: "⏱️",
        titulo: "Pedidos antecipados",
        texto: "Incentive o cliente a pedir antes do jogo e diminua correria no pico.",
      },
      {
        icone: "🇧🇷",
        titulo: "Oferta fácil de entender",
        texto: "Uma chamada simples ajuda o cliente a decidir rápido e chamar no WhatsApp.",
      },
    ],
  },

  // ----------------------------------------------------------
  // SEÇÃO: BARES, RESTAURANTES E TELÃO
  // Todos os cards do bar aceitam mídia.
  // ----------------------------------------------------------
  bar: {
    enabled: true,
    titulo: "Seu bar vai assistir ou vai vender mais?",
    descricao: "Demonstração para bares e restaurantes transformarem jogos em reservas, grupos, consumo e novos clientes no WhatsApp.",
    mensagemWhatsApp: "Olá! Quero saber como a campanha de reservas e promoções pode funcionar no meu bar ou restaurante.",

    beneficios: [
      {
        icone: "📅",
        titulo: "Reserva de mesa",
        texto: "Organize grupos e horários antes da partida para chegar com mesas mais previsíveis.",
        media: {
          type: "image",
          src: "img/imagem_05.webp",
        },
      },
      {
        icone: "🍺",
        titulo: "Combos para mesa",
        texto: "Crie ofertas para grupos consumirem mais durante o jogo.",
        media: {
          type: "image",
          src: "img/imagem_17.webp",
        },
      },
      {
        icone: "🍟",
        titulo: "Porção da Torcida",
        texto: "Sugestões de consumo compartilhado para aumentar ticket médio.",
        media: {
          type: "video",
          src: "video/reel-05.webm",
          poster: "",
        },
      },
      {
        icone: "⚽",
        titulo: "Gol Premiado",
        texto: "Ações rápidas para gerar movimento e interação durante a partida.",
        media: {
          type: "image",
          src: "img/imagem_12.webp",
        },
      },
      {
        icone: "🏆",
        titulo: "Bolão da Mesa",
        texto: "Palpites promocionais sem aposta em dinheiro para engajar clientes.",
        media: {
          type: "image",
          src: "img/imagem_01.webp",
        },
      },
    ],

    cardPrincipal: {
      titulo: "Garanta reservas antes da bola rolar",
      texto: "Use a campanha para organizar mesas, grupos e chamadas no WhatsApp antes dos jogos do Brasil.",
      icone: "🏟️",
      botaoReserva: "Ver reserva funcionando",
      botaoWhatsApp: "Quero isso no meu bar",
      mensagemWhatsApp: "Olá! Quero uma campanha com reserva de mesa para meu bar ou restaurante.",
      media: {
        type: "image",
        src: "img/imagem_16.webp",
      },
    },
  },

  // ----------------------------------------------------------
  // SEÇÃO: RESERVAS
  // Agora a reserva aparece como card e abre modal.
  // O card aceita mídia.
  //
  // NOVO AJUSTE PRESERVADO:
  // - Continua permitindo reserva para os jogos cadastrados em CONFIG.jogos.
  // - Também permite selecionar "Outro dia / fora dos jogos" para reservas comuns.
  // - Quando essa opção é escolhida, o formulário exibe um campo de data.
  // ----------------------------------------------------------
  reservas: {
    enabled: true,
    titulo: "Reserva inteligente para bares e restaurantes",
    descricao: "Mostre ao dono do negócio como o cliente pode informar jogo, horário e quantidade de pessoas com desconto calculado automaticamente.",
    diaComumLabel: "Outro dia / fora dos jogos",

    card: {
      titulo: "Reserva com desconto automático",
      texto: "Demonstração de como o cliente escolhe jogo, horário e quantidade de pessoas antes de chamar no WhatsApp.",
      selo: "Reserva inteligente",
      icone: "📅",
      botao: "Ver reserva funcionando",
      metas: [
        "Desconto por grupo",
        "WhatsApp automático",
        "Pronto para planilha",
      ],
      media: {
        type: "image",
        src: "img/imagem_05.webp",
      },
    },
  },

  // ----------------------------------------------------------
  // REGRAS DE DESCONTO DA RESERVA
  // ----------------------------------------------------------
  reservationDiscounts: [
    {
      minPeople: 1,
      maxPeople: 2,
      discount: 0,
      label: "Sem desconto",
    },
    {
      minPeople: 3,
      maxPeople: 5,
      discount: 5,
      label: "5% de desconto para grupo",
    },
    {
      minPeople: 6,
      maxPeople: 10,
      discount: 10,
      label: "10% de desconto para galera",
    },
    {
      minPeople: 11,
      maxPeople: 999,
      discount: 15,
      label: "15% de desconto especial",
    },
  ],

  // ----------------------------------------------------------
  // SEÇÃO: BOLÃO PROMOCIONAL
  // Importante: não é aposta em dinheiro.
  // É uma ação promocional vinculada a pedido ou reserva.
  //
  // O bolão agora aparece como CARD.
  // Ao clicar, abre modal com 2 combos participantes.
  // Depois libera o formulário do palpite.
  // ----------------------------------------------------------
  bolao: {
    enabled: true,
    titulo: "Bolão promocional para gerar interação",
    descricao: "Demonstração de uma ação promocional sem aposta em dinheiro, vinculada a pedido, combo ou reserva.",
    premioPrincipal: "Combo grátis",
    abrirWhatsApp: true,

    card: {
      titulo: "Bolão promocional",
      texto: "Mostre como seu cliente escolhe um combo participante, envia um palpite e volta para o WhatsApp com intenção de compra.",
      selo: "Participação promocional",
      icone: "🏆",
      botao: "Ver bolão funcionando",
      metas: [
        "Sem aposta em dinheiro",
        "Válido com pedido",
        "Prêmio especial",
      ],
      media: {
        type: "image",
        src: "img/imagem_15.webp",
      },
    },

    combosParticipantes: [
      {
        titulo: "Combo Sofá da Copa",
        descricao: "Pizza grande + refrigerante + acompanhamento para assistir em casa.",
        precoOriginal: "R$ 89,90",
        precoPromocional: "R$ 69,90",
        media: {
          type: "image",
          src: "img/202603051454_Y32t_1.avif",
        },
      },
      {
        titulo: "Combo Galera",
        descricao: "2 pizzas ou 4 burgers + bebida. Ideal para grupo de amigos.",
        precoOriginal: "R$ 149,90",
        precoPromocional: "R$ 119,90",
        media: {
          type: "image",
          src: "img/imagem_11.webp",
        },
      },
    ],

    regras: [
      "Participação válida apenas para quem pediu um dos combos participantes.",
      "A participação deve ser feita antes do início do jogo.",
      "Acertou o placar exato: concorre ao prêmio principal.",
      "Acertou o vencedor: pode ganhar cupom ou benefício menor.",
      "A promoção pode variar conforme a loja.",
      "Essa ação é promocional e não envolve aposta em dinheiro.",
    ],

    jogos: [
      { partida: "Brasil x Marrocos", data: "13/06", hora: "19h" },
      { partida: "Brasil x Haiti", data: "19/06", hora: "22h" },
      { partida: "Brasil x Escócia", data: "24/06", hora: "16h" },

    ],
  },



  // ----------------------------------------------------------
  // SEÇÃO: BOLÃO DA MESA COM GARÇOM
  // Segundo bolão presencial para clientes que estão no bar.
  // Ajuda o dono a vender combo de cerveja/porção e organizar
  // palpite por mesa, garçom, WhatsApp, n8n e Google Sheets.
  // ----------------------------------------------------------
  bolaoMesa: {
    enabled: true,
    kicker: "🍺 Bolão presencial com validação por comanda",
    titulo: "Bolão da Mesa com limite e conferência por comanda",
    descricao: "Demonstração de um bolão presencial pensado para bar cheio: o cliente compra o combo, o garçom marca na comanda, o próprio cliente preenche o palpite e o dono valida depois pela planilha.",
    premioPrincipal: "Combo Balde da Torcida",
    abrirWhatsApp: true,
    maxPalpitesPorMesa: 2,
    bloquearMinutosAntes: 10,
    anoBase: 2026,
    statusInicial: "pendente_validacao",
    validacao: "manual_por_comanda",
    regraOperacional: "max_2_palpites_por_mesa_validacao_por_comanda",

    card: {
      titulo: "Bolão da Mesa com Comanda",
      texto: "O cliente compra um combo participante, informa mesa e comanda, envia o palpite pelo celular e o dono valida depois pela comanda. Máximo de 2 palpites por mesa.",
      selo: "Presencial no bar",
      icone: "🍺",
      botao: "Ver bolão da mesa funcionando",
      metas: [
        "2 palpites por mesa",
        "Validação por comanda",
        "Corte 10 min antes",
      ],
      media: {
        type: "image",
        src: "img/imagem_17.webp",
      },
    },

    painel: {
      selo: "Antifraude simples para bar cheio",
      titulo: "O cliente preenche, mas o dono valida pela comanda",
      texto: "O garçom não perde tempo preenchendo formulário. Ele só marca o combo na comanda e avisa o cliente. O palpite entra como pendente, com mesa, comanda, combo e WhatsApp, para conferência posterior.",
      comboTitulo: "Combo 01 — Balde da Torcida",
      comboDescricao: "Exemplo: balde de cerveja + porção. Cada combo participante libera palpite, respeitando o limite de 2 palpites por mesa.",
      botao: "Testar bolão por comanda",
      passos: [
        { titulo: "Garçom marca o combo", texto: "O combo participante fica registrado na comanda da mesa." },
        { titulo: "Cliente preenche o palpite", texto: "Ele informa nome, WhatsApp, mesa, comanda, jogo e placar." },
        { titulo: "Dono valida depois", texto: "A planilha recebe como pendente e só vale se o combo estiver na comanda." },
      ],
    },

    combosParticipantes: [
      {
        titulo: "Combo 01 — Balde da Torcida",
        descricao: "Balde com cervejas + porção da casa para compartilhar durante o jogo.",
        valor: "Consulte",
      },
      {
        titulo: "Combo 02 — Mesa Campeã",
        descricao: "Combo de bebida + porção para grupos que querem participar do bolão presencial.",
        valor: "Consulte",
      },
    ],

    regras: [
      "Cada mesa pode registrar no máximo 2 palpites por jogo.",
      "O palpite só pode ser enviado até 10 minutos antes do início do jogo.",
      "O cliente preenche o palpite pelo celular após comprar um combo participante.",
      "O combo precisa estar marcado na comanda da mesa.",
      "O registro entra como pendente de validação e o estabelecimento confere pela comanda.",
      "A ação é promocional, não envolve aposta em dinheiro e não garante prêmio sem validação.",
    ],

    modalDescricao: "Comprou um combo participante? Preencha seus dados, informe mesa e comanda, envie seu palpite e aguarde validação do estabelecimento. Limite: 2 palpites por mesa e envio até 10 minutos antes do jogo.",
    mensagemWhatsApp: "",
    jogos: [
      { partida: "Brasil x Marrocos", data: "13/06", hora: "19h" },
      { partida: "Brasil x Haiti", data: "19/06", hora: "21h" },
      { partida: "Brasil x Escócia", data: "24/06", hora: "19h" },
    ],
  },

  // ----------------------------------------------------------
  // SEÇÃO: REELS DA CAMPANHA
  //
  // FUNCIONAMENTO OTIMIZADO:
  // - No carregamento inicial, o site mostra apenas a capa do reel.
  // - O vídeo real só é carregado quando o usuário clica no reel.
  // - Isso evita vários vídeos/iframes carregando ao mesmo tempo.
  // - O carrossel, ações, produto e WhatsApp continuam funcionando.
  //
  // ORIGENS ACEITAS PARA O VÍDEO:
  // type: "local"    + src/file = vídeo local em /video/ ou caminho informado
  // type: "external" + src      = link externo direto de vídeo
  // type: "youtube"  + src      = ID do vídeo no YouTube
  // type: "image"    + src/file = imagem, caso queira usar reel estático
  //
  // CAPAS/PREVIEWS:
  // cover: { type: "image", src: "imagem/capa.webp" }
  // cover: { type: "image", file: "capa.webp" } // usa /imagem/
  // cover: "imagem/capa.webp"                   // formato simples
  // ----------------------------------------------------------
  reelsConfig: {
    speedSeconds: 28,
  },

  reels: [
    {
      title: "Promoção especial",
      type: "video",
      src: "video/pizza02.mp4",
      cover: {
        type: "image",
        src: "img/reel-01-poster.webp",
      },
      description: "Exemplo de criativo curto para divulgar a campanha nas redes.",
      ctaText: "Quero criativos assim",
      whatsappMessage: "Olá! Quero criativos e reels para divulgar minha campanha dos Jogos do Brasil.",
      produto: {
        nome: "Combo Sofá da Copa",
        imagem: "https://placehold.co/240x240/003399/FFD700?text=Combo",
        descricao: "Pizza grande, bebida e acompanhamento para assistir em casa.",
        valor: "R$ 69,90",
        botao: "Pedir no WhatsApp",
      },
    },
    {
      title: "Ambiente e experiência",
      type: "video",
      src: "video/videopizza01.mp4",
      cover: {
        type: "image",
        src: "img/reel-02-poster.webp",
      },
      description: "Mostre o clima do seu negócio e leve o cliente para reservar ou chamar no WhatsApp.",
      ctaText: "Quero divulgar meu ambiente",
      whatsappMessage: "Olá! Quero usar vídeos do meu ambiente na campanha dos Jogos do Brasil.",
      produto: {
        nome: "Reserva da Torcida",
        imagem: "https://placehold.co/240x240/009c3b/FFD700?text=Mesa",
        descricao: "Mesa para assistir ao jogo com a galera e benefícios especiais.",
        valor: "Até 15% OFF",
        botao: "Reservar agora",
      },
    },
    {
      title: "Retirada com desconto",
      type: "video",
      src: "video/burger.mp4",
      cover: {
        type: "image",
        src: "img/reel-04-poster.webp",
      },
      description: "Demonstração de chamada para incentivar retirada no balcão e pedido antecipado.",
      ctaText: "Quero retirada no meu negócio",
      whatsappMessage: "Olá! Quero ativar uma campanha de retirada com desconto no meu negócio.",
      produto: {
        nome: "Combo Retirada",
        imagem: "https://placehold.co/240x240/FFD700/003399?text=Retirada",
        descricao: "Pedido pronto, sem fila e com desconto especial.",
        valor: "R$ 64,90",
        botao: "Quero retirar",
      },
    },
  ],

  // ----------------------------------------------------------
  // SEÇÃO: PROMOÇÕES ESPECIAIS
  // Todos aceitam mídia.
  // ----------------------------------------------------------
  promocoes: [
    {
      titulo: "Pedido Antecipado",
      descricao: "Incentive o cliente a pedir antes do jogo e reduza o pico de atendimento em cima da hora.",
      precoOriginal: "R$ 79,90",
      precoPromocional: "R$ 59,90",
      selo: "Pré-jogo",
      botao: "Quero pedidos antecipados",
      acao: "whatsapp",
      mensagemWhatsApp: "Olá! Quero uma campanha para gerar pedidos antecipados nos Jogos do Brasil.",
      media: {
        type: "image",
        src: "img/pizza_margherita_04.webp",
      },
    },
    {
      titulo: "Retirada Premiada",
      descricao: "Use benefícios e brindes para incentivar retirada no balcão e aumentar movimento na loja.",
      precoOriginal: "",
      precoPromocional: "Brinde especial",
      selo: "Retirada",
      botao: "Quero essa promoção",
      acao: "whatsapp",
      mensagemWhatsApp: "Olá! Quero usar retirada premiada na minha campanha dos Jogos do Brasil.",
      media: {
        type: "image",
        src: "img/imagem_13.webp",
      },
    },
    {
      titulo: "Mesa da Torcida",
      descricao: "Demonstração de oferta para grupos reservarem mesa e consumirem mais durante a partida.",
      precoOriginal: "",
      precoPromocional: "Até 15% OFF",
      selo: "Grupo",
      botao: "Ver reserva funcionando",
      acao: "scroll",
      scroll: "#reservas",
      mensagemWhatsApp: "Olá! Quero reservar uma mesa para os Jogos do Brasil.",
      media: {
        type: "image",
        src: "img/imagem_04.webp",
      },
    },
  ],

  // ----------------------------------------------------------
  // ROLETA PROMOCIONAL
  // Prêmios com código e desconto. Edite aqui sem mexer no script.
  // ----------------------------------------------------------
  roulette: {
    enabled: true,
    delaySeconds: 3,

    // Controle de reaparição da roleta:
    // A roleta só aparece novamente após o prazo definido em horas.
    // Padrão: 48 horas. Edite o campo hours para mudar.
    cooldownExibicao: {
      enabled: true,
      hours: 48,
      storageKey: "jogosBrasilRoletaExibidaV1",
    },

    spinDurationMs: 5600,
    extraSpins: 8,
    showOncePerSession: false,
    mensagemWhatsApp: "",

    // Limite de giro:
    // - Sem backend: bloqueia 1 giro por navegador/celular usando localStorage.
    // - Com backend em serverUrl: o servidor pode bloquear também por IP.
    limiteGiro: {
      enabled: true,
      storageKey: "jogosBrasilRoletaUsadaV1",
      textoBloqueado: "Giro já utilizado",
      mensagemBloqueado: "Você já girou a roleta neste aparelho. Use o benefício liberado no WhatsApp.",

      // Para bloquear por IP de verdade, conecte aqui um endpoint n8n/Apps Script/backend.
      // O frontend sozinho não consegue ler ou bloquear IP público com segurança.
      serverUrl: "",
      requireServer: false,
    },

    prizes: [
      {
        nome: "Desconto da Torcida",
        desconto: 5,
        codigo: "BRASIL5",
        mensagem: "Use seu desconto em pedidos feitos antes do jogo.",
        cta: "Usar 5% no WhatsApp",
      },
      {
        nome: "Gol de Desconto",
        desconto: 10,
        codigo: "GOL10",
        mensagem: "Aproveite para pedir agora e garantir o benefício.",
        cta: "Usar 10% agora",
      },
      {
        nome: "Combo Especial",
        desconto: 12,
        codigo: "COMBO12",
        mensagem: "Benefício válido para combos participantes da campanha.",
        cta: "Pedir combo com desconto",
      },
      {
        nome: "Retirada Premiada",
        desconto: 15,
        codigo: "RETIRA15",
        mensagem: "Peça pelo WhatsApp, retire no balcão e economize.",
        cta: "Usar na retirada",
      },
      {
        nome: "Brinde da Copa",
        desconto: null,
        codigo: "BRINDE10",
        mensagem: "Chame no WhatsApp e consulte o brinde disponível.",
        cta: "Resgatar brinde",
      },
      {
        nome: "Cupom Surpresa",
        desconto: 8,
        codigo: "HEXA8",
        mensagem: "Cupom surpresa liberado para a campanha.",
        cta: "Usar cupom",
      },
    ],
  },


  // ----------------------------------------------------------
  // SEÇÃO: DÚVIDAS E QUEBRA DE OBJEÇÕES
  // Conteúdo para convencer donos de negócios a usar a campanha.
  // ----------------------------------------------------------
  duvidasObjecoes: {
    enabled: true,
    kicker: "💡 Dúvidas comuns",
    titulo: "Antes de pensar ‘meu negócio não precisa disso’...",
    descricao: "Veja como a campanha foi pensada para bares, restaurantes, pizzarias, hamburguerias e negócios locais que querem vender mais nos jogos do Brasil.",

    destaque: {
      icone: "🇧🇷",
      titulo: "O movimento dos jogos vai acontecer. A pergunta é: seu negócio estará preparado?",
      texto: "Quando o cliente decide pedir, reservar ou chamar no WhatsApp, ele precisa encontrar uma experiência rápida, clara e convincente. Essa campanha organiza ofertas, botões, reservas, promoções e chamadas em uma página pronta para conversão.",
      botao: "Quero entender a campanha",
      mensagemWhatsApp: "Olá! Quero entender como a campanha dos Jogos do Brasil pode funcionar no meu negócio.",
    },

    itens: [
      {
        pergunta: "Meu negócio é pequeno. Mesmo assim serve para mim?",
        resposta: "Sim. A campanha foi pensada para negócios locais que precisam parecer mais profissionais, receber pedidos com clareza e aproveitar datas de alto movimento sem depender só de post no Instagram.",
      },
      {
        pergunta: "Eu já tenho WhatsApp. Por que preciso de uma página?",
        resposta: "O WhatsApp fecha a venda, mas a página prepara o cliente. Ela mostra oferta, benefícios, reservas, promoções, retirada, bolão e chamadas organizadas antes da pessoa chamar.",
      },
      {
        pergunta: "Isso ajuda mesmo a vender mais nos jogos?",
        resposta: "Ajuda porque cria caminhos claros de ação: pedir em casa, retirar com desconto, reservar mesa, participar de promoção e chamar no WhatsApp com mensagem pronta.",
      },
      {
        pergunta: "Dá muito trabalho para usar?",
        resposta: "Não. A estrutura fica pronta para a campanha. O cliente navega, clica e chama. Você pode focar na operação, nos pedidos e no atendimento.",
      },
      {
        pergunta: "Posso usar depois da campanha?",
        resposta: "Sim. A estrutura pode ser adaptada para outras datas, promoções, eventos, aniversários, finais de campeonato, feriados e campanhas sazonais.",
      },
      {
        pergunta: "E se eu quiser impulsionar?",
        resposta: "A página já nasce pronta para receber tráfego: tem oferta, chamada, WhatsApp, cardápio, reservas e seções pensadas para conversão.",
      },
    ],
  },

  // ----------------------------------------------------------
  // SEÇÃO: POTENCIALIZE SUA CAMPANHA
  // Benefícios inteligentes + bônus de impulsionamento
  // ----------------------------------------------------------
  potencializacao: {
    enabled: true,
    kicker: "⚽ Inteligência comercial",
    titulo: "Muito além de um site bonito",
    descricao: "Além de vender nos dias de jogo, a campanha mostra uma estrutura profissional para organizar clientes, criar base de dados e preparar novas ações de venda.",

    media: {
      type: "image",
      src: "https://cdn-blog.superprof.com/blog_br/wp-content/uploads/2026/02/copa-mundo-2026.png",
      poster: "",
    },

    beneficios: [
      {
        icone: "⏰",
        titulo: "Lembretes inteligentes",
        texto: "Avise clientes antes dos jogos, incentive pedidos antecipados e reduza correria nos horários de pico.",
      },
      {
        icone: "📊",
        titulo: "Clientes na planilha",
        texto: "Pedidos, reservas, bolão e interações podem alimentar uma planilha para organização e acompanhamento.",
      },
      {
        icone: "🧠",
        titulo: "Banco de dados de clientes",
        texto: "Cada contato vira uma oportunidade para futuras campanhas, aniversários, promoções e remarketing.",
      },
      {
        icone: "🚀",
        titulo: "Mais força na divulgação",
        texto: "A campanha pode ser usada no WhatsApp, Instagram, tráfego pago, grupos locais e ações de lançamento.",
      },
    ],

    bonus: {
      enabled: true,
      selo: "Bônus por tempo limitado",
      titulo: "Primeira campanha de impulsionamento sem custo",
      texto: "Para acelerar o início da divulgação, quem ativar a campanha dentro do prazo recebe a primeira configuração de impulsionamento sem custo de gestão.",
      horas: 30,
      destaque: "Válido para novos clientes que fecharem dentro do prazo.",
      botao: "Quero ativar minha campanha",
      mensagemWhatsApp: "Olá! Quero ativar a campanha dos Jogos do Brasil e aproveitar o bônus de impulsionamento sem custo dentro do prazo.",
    },
  },

  // ----------------------------------------------------------
  // CTA FINAL
  // ----------------------------------------------------------
  finalCTA: {
    titulo: "A bola vai rolar. Seu negócio precisa estar pronto.",
    texto: "Ative uma campanha pronta para transformar os Jogos do Brasil em pedidos no WhatsApp, reservas, combos, retirada com desconto, roleta promocional e novos clientes.",
    mensagemWhatsApp: "Olá! Quero ativar uma campanha dos Jogos do Brasil para meu negócio. Pode me mostrar como funciona?",
  },

  // ----------------------------------------------------------
  // REDES SOCIAIS
  // ----------------------------------------------------------
  redes: {
    instagram: "https://instagram.com/",
    tiktok: "https://tiktok.com/@",
    youtube: "https://youtube.com/@",
    whatsapp: "",
  },



  // ----------------------------------------------------------
  // LOCALIZAÇÃO / GOOGLE MAPS REAL
  // Use na demonstração para mostrar ao dono que o site pode exibir
  // o mapa oficial do estabelecimento, com endereço, rota e pin real.
  // ----------------------------------------------------------
  localizacao: {
    enabled: true,
    kicker: "📍 Google Maps integrado",
    titulo: "Mostre o endereço real do estabelecimento com Google Maps",
    descricao: "A campanha também pode exibir o mapa oficial do negócio dentro do site, ajudando clientes a encontrarem a rota, retirarem no balcão ou chegarem para assistir ao jogo no local.",
    nome: "Nome do Estabelecimento",
    endereco: "Rua Exemplo, 123 — Bairro / Cidade",
    referencia: "Próximo ao ponto de referência principal",
    horario: "Funcionamento especial nos dias de jogo",
    googleMapsUrl: "https://maps.google.com/",
    googleMapsEmbedUrl: "",
    mapSubtitle: "Google Maps real integrado à campanha",
    botaoPrimario: "Abrir no Google Maps",
    botaoSecundario: "Quero essa localização na campanha",
    mensagemWhatsApp: "Olá! Quero minha campanha com Google Maps real, endereço e rota para meu estabelecimento.",
  },

  // ----------------------------------------------------------
  // INTEGRAÇÕES — preencha quando disponíveis
  // ----------------------------------------------------------
  integracoes: {
    n8n: {
      webhookUrl: "",
    },
    googleAppsScript: {
      url: "",
    },
    facebookPixelId: "",
    gtmId: "",
  },

  // ----------------------------------------------------------
  // TEXTOS DO RODAPÉ
  // ----------------------------------------------------------
  rodape: {
    textoCopyright: "© 2026|2027 Jogos do Brasil. Todos os direitos reservados.",
    textoInstitucional: "Demonstração de campanha comercial para bares, restaurantes, pizzarias, hamburguerias e deliverys venderem mais nos Jogos do Brasil.",

    // Use imagem local, link externo, vídeo local ou vídeo externo.
    // Exemplos:
    // src: "img/footer-campanha.png"
    // src: "https://seudominio.com/footer-campanha.png"
    // type: "image" | "video" | "local" | "external"
    imagemAnimada: {
      enabled: true,
      type: "image",
      src: "img/logo02.png",
      alt: "Imagem demonstrativa da campanha Jogos do Brasil",
      poster: "",
    },

    // Compatibilidade com versões anteriores do site/painel.
    imagemDemonstrativa: {
      enabled: true,
      type: "image",
      src: "img/logo02.png",
      alt: "Imagem demonstrativa da campanha Jogos do Brasil",
      poster: "",
    },
  },

};

// ============================================================
// CONEXÃO COM O PAINEL ADMINISTRATIVO
// Permite que o painel leia e que o site use a configuração salva
// no navegador durante os testes.
//
// IMPORTANTE:
// Agora a configuração salva no localStorage é mesclada com a base
// padrão, e não substitui tudo. Assim campos novos como roleta premium,
// imagem animada do rodapé e produtos dos reels continuam existindo
// mesmo se o navegador tiver uma configuração antiga salva.
// ============================================================
function mergeConfigDeep(defaultConfig, savedConfig) {
  if (!savedConfig || typeof savedConfig !== "object" || Array.isArray(savedConfig)) {
    return defaultConfig;
  }

  const output = Array.isArray(defaultConfig)
    ? [...defaultConfig]
    : { ...defaultConfig };

  Object.keys(savedConfig).forEach((key) => {
    const savedValue = savedConfig[key];
    const defaultValue = output[key];

    if (
      savedValue &&
      typeof savedValue === "object" &&
      !Array.isArray(savedValue) &&
      defaultValue &&
      typeof defaultValue === "object" &&
      !Array.isArray(defaultValue)
    ) {
      output[key] = mergeConfigDeep(defaultValue, savedValue);
    } else {
      output[key] = savedValue;
    }
  });

  return output;
}

try {
  const adminSavedConfig = localStorage.getItem("jogosBrasilAdminConfigV1");

  if (adminSavedConfig) {
    const parsedAdminConfig = JSON.parse(adminSavedConfig);

    if (parsedAdminConfig && typeof parsedAdminConfig === "object" && Object.keys(parsedAdminConfig).length > 0) {
      const mergedConfig = mergeConfigDeep(CONFIG, parsedAdminConfig);
      Object.keys(CONFIG).forEach((key) => delete CONFIG[key]);
      Object.assign(CONFIG, mergedConfig);
      window.CONFIG = CONFIG;
    } else {
      window.CONFIG = CONFIG;
    }
  } else {
    window.CONFIG = CONFIG;
  }
} catch (error) {
  window.CONFIG = CONFIG;
  console.warn("Não foi possível carregar configuração do painel:", error);
}
