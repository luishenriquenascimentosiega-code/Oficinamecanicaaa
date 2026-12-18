/* =========================================================================
   Site de oficina (versão de portfólio) · funcionamento do site
   -------------------------------------------------------------------------
   1) DADOS DA OFICINA: troque o que for preciso no objeto OFICINA abaixo.
      Tudo marcado com "conf: true" ou com a classe "confirmar" é EXEMPLO
      e precisa ser confirmado com a oficina.
      Quando estiver tudo certo, mude "rascunho" para false: isso tira a
      faixa de aviso, os sublinhados laranja e os blocos só de rascunho.
   2) Sem o servidor (prévia, arquivo aberto no computador), o site não guarda
      nada: agendamento e orçamento só montam uma mensagem para o WhatsApp.
      Com o servidor do Cloudflare (src/worker.js), o visitante também pode
      "Enviar pedido": o pedido vai para o banco e aparece no painel (/painel/).
   3) Com o servidor, o que o dono salva no painel substitui os dados abaixo
      (veja "CONTEÚDO DO PAINEL", logo depois dos pacotes).
   ========================================================================= */
{
const OFICINA = {
  rascunho: true,
  nome: "Borracharia e Oficina Móvel do GG",
  telefone: "(67) 98105-0751",
  telefoneLink: "+5567981050751",
  whatsapp: "5567981050751",
  endereco: "R. Geny Martins Reinaldth",
  bairro: "",
  cidade: "Nova Andradina – MS",
  cep: "79756-078",
  email: "",                               // deixe "" para esconder
  instagram: "", facebook: "", youtube: "", // links das redes; "" esconde
  nota: "4,9", totalAvaliacoes: 56,        // ficha do Google
  fusoHorario: "America/Campo_Grande",
  atualizado: "18/12/2026",
  // Aberto 24 horas. Dias: 0 = domingo ... 6 = sábado
  horarios: {
    1: [[0, 24]], 2: [[0, 24]], 3: [[0, 24]],
    4: [[0, 24]], 5: [[0, 24]], 6: [[0, 24]], 0: [[0, 24]]
  },
  horariosTexto: [["Todos os dias", "Aberto 24 horas"]],
  // Horários que o cliente pode escolher no agendamento (a oficina confirma depois)
  vagas: { semana: ["08:00", "09:00", "10:00", "13:00", "14:00", "15:00", "16:00", "17:00"], sabado: ["08:00", "09:00", "10:00"] },
  marcasAtendidas: [],                     // ex.: ["Chevrolet","Fiat"]; só marcas que a oficina realmente atende
  equipe: [],                              // ex.: {nome:"", cargo:"", texto:"", foto:"fotos/nome.webp"}
  campanha: {
    ativa: true,
    titulo: "Vai pegar a estrada nas festas?",
    texto: "Faça o check-up antes de viajar: freios, pneus, suspensão, óleo, luzes e bateria conferidos para você sair tranquilo."
  }
};

/* Fotos ilustrativas de uso livre do Pexels (licença Pexels, uso comercial permitido).
   Troque pelos arquivos das fotos reais da oficina quando tiver. */
const FOTOS = {
  hero: "fotos/hero.webp", oficina: "fotos/oficina.webp", oficinaMotor: "fotos/oficina-motor.webp",
  diagnostico: "fotos/diagnostico.webp", elevador: "fotos/elevador.webp", elevador2: "fotos/elevador2.webp",
  embaixo: "fotos/embaixo.webp", ferramentas: "fotos/ferramentas.webp", bancada: "fotos/bancada.webp",
  tecnicoMotor: "fotos/tecnico-motor.webp", tecnicoTablet: "fotos/tecnico-tablet.webp", capo: "fotos/capo.webp",
  roda: "fotos/roda.webp", roda2: "fotos/roda2.webp", estrada: "fotos/estrada.webp", painel: "fotos/painel.webp",
  revisao: "fotos/revisao.webp", oleo: "fotos/oleo.webp", freios: "fotos/freios.webp", suspensao: "fotos/suspensao.webp",
  motor: "fotos/motor.webp", eletrica: "fotos/eletrica.webp", ar: "fotos/ar-condicionado.webp", embreagem: "fotos/embreagem.webp"
};
const CREDITOS = "Fotos ilustrativas do Pexels: cottonbro studio, Artem Podrez, Jose Ricardo Barraza Morachis, Gustavo Fring, Théo Delavo, Erik Mclean, Andrea Piacquadio, Ceren Büşra Sevtekin, Yakup Polat, Ahmet Onur Yeygün, Daniel Andraski, Jae Park, FBO Media, Cemrecan Yurtman, Vladimir Srajber, Lucas Oliveira e Ryland Zweifel.";

const CATEGORIAS = [["todos", "Todos"], ["preventiva", "Manutenção preventiva"], ["freios", "Freios e suspensão"], ["motor", "Motor e elétrica"], ["conforto", "Conforto e câmbio"]];
const ETAPAS_PADRAO = (nome) => [
  ["Conversa sobre o carro", "Você conta o que notou. Vídeo ou foto pelo WhatsApp ajudam."],
  ["Inspeção e diagnóstico", "O mecânico confere o sistema de " + nome.toLowerCase() + " e encontra a causa."],
  ["Orçamento explicado", "Você recebe o que precisa ser feito, o que pode esperar e o valor."],
  ["Serviço aprovado e feito", "A oficina só começa depois da sua aprovação."],
  ["Teste e entrega", "O carro é conferido antes de voltar para você."]
];

const SERVICOS = [
  { slug: "revisao", nome: "Revisão completa", cat: "preventiva", icone: "revisao", foto: "revisao",
    resumo: "Checagem geral antes de viajar ou na quilometragem do manual.",
    descricao: "A revisão é uma checagem geral feita com calma. O mecânico olha os sistemas que mais se desgastam e monta uma lista do que precisa de atenção agora e do que pode esperar. Você recebe o orçamento antes e decide o que fazer.",
    sinais: ["Vai pegar a estrada", "Chegou a quilometragem indicada no manual", "Faz mais de um ano da última revisão", "Acabou de comprar um carro usado"],
    faz: ["Checagem de freios, suspensão e direção", "Nível e estado do óleo e dos fluidos", "Bateria, luzes e parte elétrica", "Correias, mangueiras e arrefecimento", "Lista do que precisa de atenção, com orçamento"],
    beneficios: [["estrada", "Menos surpresa na estrada", "Problemas pequenos aparecem antes de virar quebra no meio da viagem."], ["dinheiro", "Gasto planejado", "Você sabe o que precisa agora e o que pode ficar para depois."], ["escudo", "Carro mais seguro", "Freios, pneus e suspensão conferidos de uma vez."]],
    equip: ["Elevador automotivo", "Scanner de diagnóstico"],
    duvidas: [["Quanto tempo leva uma revisão?", "Depende do carro e do que for encontrado. A oficina passa a previsão junto com o orçamento.", true], ["Preciso levar o manual?", "Ajuda, porque ele mostra o plano de revisão do fabricante. Se não tiver, a oficina consulta pelo modelo.", false]],
    rel: ["oleo", "freios", "suspensao"] },
  { slug: "oleo", nome: "Óleo e filtros", cat: "preventiva", icone: "oleo", foto: "oleo",
    resumo: "Troca de óleo do motor e dos filtros de óleo, ar e combustível.",
    descricao: "O óleo lubrifica e protege as peças internas do motor. Com o uso ele perde essas propriedades, por isso o manual indica a troca por quilometragem ou por tempo, o que vencer primeiro. A troca é feita com o óleo na especificação do manual, junto com os filtros.",
    sinais: ["Chegou a quilometragem ou o prazo da troca", "Luz do óleo acesa no painel", "Óleo escuro ou abaixo do nível na vareta", "Motor mais barulhento que o normal"],
    faz: ["Troca do óleo do motor na especificação do manual", "Troca do filtro de óleo", "Troca dos filtros de ar e de combustível", "Conferência de vazamentos"],
    beneficios: [["motor", "Motor protegido", "Óleo novo reduz o atrito e o desgaste das peças internas."], ["alvo", "Troca no prazo certo", "Seguindo o manual, você não troca nem antes nem depois da hora."], ["revisao", "Histórico em dia", "Trocas registradas ajudam na garantia de fábrica e na hora de vender o carro."]],
    equip: ["Elevador automotivo", "Recolhedor de óleo usado"],
    duvidas: [["Posso só completar o nível?", "Completar ajuda numa emergência, mas não substitui a troca: o óleo velho continua no motor.", false], ["Qual óleo vai no meu carro?", "O que está indicado no manual. A oficina confere a especificação pelo modelo e pelo motor.", false]],
    rel: ["revisao", "motor"] },
  { slug: "freios", nome: "Freios", cat: "freios", icone: "freio", foto: "freios",
    resumo: "Pastilhas, discos, fluido e aquele chiado ao frear.",
    descricao: "O sistema de freio transforma a força do pedal em atrito nas rodas. Pastilhas e discos se desgastam com o uso, e o fluido de freio absorve umidade com o tempo, o que reduz a eficiência. A revisão mede o desgaste e confere o sistema inteiro.",
    sinais: ["Chiado ou rangido ao frear", "Pedal baixo, duro ou esponjoso", "Carro puxando para um lado na freada", "Volante ou pedal tremendo ao frear", "Luz de freio acesa no painel"],
    faz: ["Troca de pastilhas e lonas", "Troca ou retífica de discos", "Troca do fluido de freio", "Revisão de pinças, cilindros e mangueiras"],
    beneficios: [["escudo", "Frenagem mais curta", "Freio em dia para o carro no menor espaço possível."], ["dinheiro", "Conserto mais barato", "Pastilha gasta até o fim risca o disco e encarece o serviço."], ["alvo", "Pedal firme", "Fluido novo e sistema sem ar deixam a freada previsível."]],
    equip: ["Elevador automotivo", "Ferramentas para pinças e cilindros"],
    duvidas: [["De quanto em quanto tempo troca a pastilha?", "Depende do uso e do carro. O ideal é conferir o desgaste em cada revisão.", false], ["O chiado sempre é pastilha gasta?", "Nem sempre. Pode ser sujeira, umidade ou o tipo de pastilha. Por isso a oficina olha antes de trocar.", false]],
    rel: ["suspensao", "revisao"] },
  { slug: "suspensao", nome: "Suspensão", cat: "freios", icone: "suspensao", foto: "suspensao",
    resumo: "Amortecedores, buchas e barulhos ao passar em buraco.",
    descricao: "A suspensão mantém os pneus no chão e o carro estável nas curvas e nos buracos. Amortecedores, buchas e pivôs se desgastam aos poucos e o motorista nem sempre percebe. A conferência é feita com o carro no elevador.",
    sinais: ["Barulho ao passar em buraco ou lombada", "Carro balançando demais nas curvas", "Pneus gastando de um lado só", "Volante torto ou carro puxando"],
    faz: ["Troca de amortecedores e molas", "Troca de buchas, bieletas e pivôs", "Revisão de bandejas e terminais de direção", "Indicação de alinhamento quando precisa"],
    beneficios: [["escudo", "Carro firme nas curvas", "Mais estabilidade e controle, principalmente em pista molhada."], ["alvo", "Pneus duram mais", "Suspensão boa evita desgaste torto dos pneus."], ["coracao", "Menos barulho", "Buchas e bieletas novas acabam com os estalos."]],
    equip: ["Elevador automotivo", "Ferramentas para molas e amortecedores"],
    duvidas: [["Preciso trocar os amortecedores em par?", "Em geral se troca o par do mesmo eixo, para o carro não ficar desequilibrado. A oficina confirma no orçamento.", false], ["Depois da suspensão precisa alinhar?", "Muitas vezes sim, quando a troca mexe na geometria da roda. A oficina avisa quando for o caso.", false]],
    rel: ["freios", "revisao"] },
  { slug: "motor", nome: "Motor e injeção", cat: "motor", icone: "motor", foto: "motor",
    resumo: "Falhas, luz da injeção acesa e diagnóstico com scanner.",
    descricao: "A injeção eletrônica controla a mistura de ar e combustível. Quando algo sai do normal, a central do carro registra um código de falha e pode acender a luz no painel. O scanner lê esses códigos e ajuda a achar a causa antes de trocar qualquer peça.",
    sinais: ["Luz da injeção acesa", "Motor falhando ou engasgando", "Carro gastando mais combustível", "Dificuldade para dar partida", "Marcha lenta irregular"],
    faz: ["Diagnóstico com scanner", "Limpeza de bicos injetores", "Troca de velas e cabos", "Revisão de sensores e corpo de borboleta"],
    beneficios: [["scanner", "Diagnóstico antes da troca", "Você paga pela peça que resolve, não por tentativa."], ["dinheiro", "Menos consumo", "Motor regulado gasta menos combustível."], ["raio", "Partida sem susto", "Velas, bicos e sensores em dia evitam falhas."]],
    equip: ["Scanner de diagnóstico", "Equipamento de limpeza de bicos"],
    duvidas: [["A luz da injeção acendeu. Posso rodar?", "Se a luz estiver piscando ou o motor falhando, evite rodar e chame a oficina. Se estiver acesa fixa e o carro andando normal, traga assim que puder.", false], ["Limpeza de bicos resolve falha?", "Às vezes. Por isso o diagnóstico vem antes: a falha pode ser vela, cabo, bobina ou sensor.", false]],
    rel: ["eletrica", "oleo"] },
  { slug: "eletrica", nome: "Elétrica", cat: "motor", icone: "raio", foto: "eletrica",
    resumo: "Bateria, alternador, motor de arranque e faróis.",
    descricao: "A parte elétrica alimenta tudo, da partida aos faróis. A bateria guarda a carga, o alternador recarrega com o motor ligado e o motor de arranque dá a partida. Quando um deles falha os sintomas se parecem, por isso cada peça é testada.",
    sinais: ["Bateria descarregando", "Carro demorando para pegar", "Luzes fracas ou piscando", "Luz da bateria acesa no painel"],
    faz: ["Teste e troca de bateria", "Revisão de alternador e motor de arranque", "Faróis, lanternas e fusíveis", "Busca de curto e de consumo de bateria"],
    beneficios: [["raio", "Sem pane na hora errada", "Bateria e alternador testados antes de deixarem você na mão."], ["alvo", "Troca só do que precisa", "O teste separa bateria fraca de alternador com defeito."], ["sol", "Luzes em dia", "Faróis e lanternas funcionando para ver e ser visto."]],
    equip: ["Testador de bateria", "Multímetro automotivo"],
    duvidas: [["Quanto tempo dura uma bateria?", "Varia com o uso, o clima e o carro. Se ela dá sinais de fraqueza, vale testar antes de ficar na mão.", false], ["Por que a bateria descarrega com o carro parado?", "Pode ser bateria fraca ou algum item consumindo energia com o carro desligado. O teste mostra qual é o caso.", false]],
    rel: ["motor", "ar"] },
  { slug: "ar", nome: "Ar-condicionado", cat: "conforto", icone: "floco", foto: "ar",
    resumo: "Carga de gás, higienização e ar que não gela.",
    descricao: "O ar-condicionado precisa da carga de gás certa, do compressor funcionando e de filtro e dutos limpos. No calor ele trabalha muito, então vale conferir antes do verão.",
    sinais: ["Ar não gela ou gela pouco", "Cheiro ruim quando liga o ar", "Barulho ao ligar o ar", "Vento fraco nas saídas"],
    faz: ["Carga de gás", "Higienização do sistema", "Troca do filtro de cabine", "Busca de vazamentos"],
    beneficios: [["floco", "Ar gelando de novo", "Carga certa e sistema sem vazamento."], ["coracao", "Ar mais limpo", "Filtro novo e higienização tiram poeira e mau cheiro."], ["dinheiro", "Problema pego cedo", "Um vazamento pequeno resolvido cedo evita estragos maiores."]],
    equip: ["Máquina de recarga de ar-condicionado", "Detector de vazamento"],
    duvidas: [["De quanto em quanto tempo troca o filtro de cabine?", "O manual indica o prazo. Em lugar com muita poeira pode ser preciso trocar antes.", false], ["Ar que não gela é sempre falta de gás?", "Não. Pode ser vazamento, compressor, ventilador ou parte elétrica. A oficina testa antes.", false]],
    rel: ["eletrica", "revisao"] },
  { slug: "embreagem", nome: "Embreagem e câmbio", cat: "conforto", icone: "cambio", foto: "embreagem",
    resumo: "Pedal duro, marcha arranhando ou carro patinando.",
    descricao: "A embreagem liga e desliga o motor das rodas na troca de marcha. O disco se desgasta com o uso, mais rápido no trânsito pesado e nas subidas. O câmbio também precisa de óleo na medida certa e de regulagem.",
    sinais: ["Pedal duro ou alto demais", "Marcha arranhando ou difícil de engatar", "Carro patinando ao acelerar", "Cheiro de queimado na subida"],
    faz: ["Troca do kit de embreagem", "Revisão do câmbio e do óleo do câmbio", "Regulagem do cabo ou do sistema hidráulico", "Diagnóstico de barulhos no câmbio"],
    beneficios: [["cambio", "Trocas de marcha suaves", "Pedal na altura certa e marchas entrando sem esforço."], ["estrada", "Evita parar na rua", "Embreagem no fim pode deixar o carro sem tração de uma hora para outra."], ["escudo", "Câmbio preservado", "Óleo e regulagem em dia evitam desgaste das engrenagens."]],
    equip: ["Elevador automotivo", "Macaco de câmbio"],
    duvidas: [["O que faz a embreagem gastar mais rápido?", "Descansar o pé no pedal, segurar o carro na subida usando a embreagem e muito arranca e para.", false], ["Vocês atendem câmbio automático?", "Resposta a confirmar com a oficina.", true]],
    rel: ["revisao", "motor"] }
];

const DIFERENCIAIS = [
  ["zap", "Orçamento no WhatsApp", "Mande foto ou vídeo do problema"],
  ["estrela", "Nota 4,9 no Google", "56 avaliações de clientes"],
  ["maleta", "8 serviços num lugar só", "Da revisão ao ar-condicionado"],
  ["scanner", "Diagnóstico com scanner", "Para luz da injeção e falhas"],
  ["calendario", "Aberto 24 horas", "Todos os dias"]
];
const ESPECIALIDADES = [
  ["scanner", "Diagnóstico com scanner", "Leitura dos códigos de falha da injeção antes de trocar qualquer peça.", false],
  ["revisao", "Manutenção preventiva", "Revisão completa e check-up de viagem para evitar quebra na estrada.", false],
  ["zap", "Atendimento pelo WhatsApp", "Orçamento, agendamento e dúvidas na mesma conversa, com foto e vídeo.", false],
  ["olho", "Orçamento antes do serviço", "Você aprova o que vai ser feito e o valor antes de a oficina começar.", true],
  ["check-circ", "Peças trocadas à vista", "As peças substituídas ficam à disposição para você ver.", true],
  ["escudo", "Garantia do serviço", "Prazo de garantia das peças e da mão de obra informado no orçamento.", true]
];
const VALORES = [
  ["alvo", "Missão", "Cuidar do carro de cada cliente com honestidade: diagnóstico primeiro, serviço depois."],
  ["sol", "Visão", "Ser a oficina de confiança do bairro e da região."],
  ["coracao", "Valores", "Honestidade no orçamento, serviço bem feito, explicação clara e respeito ao tempo do cliente."]
];
const ESTRUTURA = [
  ["elevador", "Elevadores automotivos", "Para revisar suspensão, freios e escapamento por baixo do carro."],
  ["scanner", "Scanner de diagnóstico", "Lê os códigos de falha da injeção e de outros sistemas."],
  ["floco", "Equipamento de ar-condicionado", "Para carga de gás e busca de vazamentos."],
  ["maleta", "Ferramental completo", "Ferramentas para motor, freios, suspensão e embreagem."]
];
const PROCESSO = [
  ["Contato ou agendamento", "Você chama no WhatsApp ou agenda pelo site e conta o que o carro está fazendo."],
  ["Recepção do carro", "O carro chega e a oficina anota o que você relatou."],
  ["Inspeção e diagnóstico", "O mecânico encontra a causa, com scanner quando precisa."],
  ["Orçamento explicado", "Você recebe o que precisa ser feito, o que pode esperar e o valor."],
  ["Sua aprovação", "Nada é feito sem o seu ok."],
  ["Execução do serviço", "O serviço aprovado é feito com as peças combinadas."],
  ["Conferência final", "Teste do carro e checagem do que foi trocado."],
  ["Entrega", "Você recebe o carro e a explicação do que foi feito."]
];
const PACOTES = [
  { id: "viagem", nome: "Check-up pré-viagem", para: "Antes de pegar a estrada", destaque: true,
    itens: ["Freios e fluido de freio", "Pneus, estepe e calibragem", "Suspensão e direção", "Óleo, filtros e arrefecimento", "Luzes, bateria e palhetas"] },
  { id: "basica", nome: "Revisão básica", para: "Para o dia a dia",
    itens: ["Troca de óleo e filtro de óleo", "Conferência dos fluidos", "Checagem visual de freios e pneus", "Luzes e bateria"] },
  { id: "completa", nome: "Revisão completa", para: "Na quilometragem do manual",
    itens: ["Tudo da revisão básica", "Filtros de ar, combustível e cabine", "Freios e suspensão no elevador", "Diagnóstico com scanner", "Lista do que precisa de atenção"] }
];

/* =========================================================================
   CONTEÚDO DO PAINEL
   Quando o site roda no Cloudflare com o backend, o servidor coloca em
   window.OFICINA_SERVIDOR o que o dono salvou no painel. Aqui isso substitui
   os valores escritos acima. Sem servidor, vale o que está escrito acima.
   ========================================================================= */
const SERVIDOR = window.OFICINA_SERVIDOR && window.OFICINA_SERVIDOR.servidor ? window.OFICINA_SERVIDOR : null;
// fotos que o dono trocou pelo painel: passam a vir do servidor (/img/chave?v=versão)
if (SERVIDOR && SERVIDOR.fotos && typeof SERVIDOR.fotos === "object") {
  Object.keys(FOTOS).forEach((k) => {
    const v = SERVIDOR.fotos[k];
    if (Number.isInteger(v) && v > 0) FOTOS[k] = "/img/" + k + "?v=" + v;
  });
}
const NOMES_DIAS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const horaNum = (h) => +h.slice(0, 2) + +h.slice(3) / 60;
const horaTexto = (h) => { const [a, b] = h.split(":"); return +a + "h" + (b === "00" ? "" : b); };
function textoHorarios(hor) {
  const chave = (d) => JSON.stringify(hor[d] || []), grupos = [];
  [1, 2, 3, 4, 5, 6, 0].forEach((d) => {
    const g = grupos[grupos.length - 1];
    if (g && d !== 0 && chave(g[g.length - 1]) === chave(d)) g.push(d); else grupos.push([d]);
  });
  return grupos.map((dias) => {
    const nome = dias.length === 1 ? NOMES_DIAS[dias[0]] : NOMES_DIAS[dias[0]] + " a " + NOMES_DIAS[dias[dias.length - 1]].toLowerCase();
    const faixas = hor[dias[0]] || [];
    return [nome, faixas.length ? faixas.map(([a, b]) => horaTexto(a) + " às " + horaTexto(b)).join(" · ") : "Fechado", dias];
  });
}
if (SERVIDOR && SERVIDOR.conteudo) {
  const c = SERVIDOR.conteudo, k = c.contato || {};
  ["telefone", "endereco", "bairro", "cidade", "cep", "email", "instagram", "facebook", "youtube"].forEach((x) => { if (typeof k[x] === "string") OFICINA[x] = k[x]; });
  const dig = (k.telefone || "").replace(/\D/g, "");
  if (dig) OFICINA.telefoneLink = "+" + (dig.length <= 11 ? "55" + dig : dig);
  if (k.whatsapp) OFICINA.whatsapp = k.whatsapp;
  if (c.nota) OFICINA.nota = c.nota;
  if (Number.isInteger(c.totalAvaliacoes)) OFICINA.totalAvaliacoes = c.totalAvaliacoes;
  if (c.horarios) {
    OFICINA.horarios = Object.fromEntries(Object.entries(c.horarios).map(([d, l]) => [d, l.map(([a, b]) => [horaNum(a), horaNum(b)])]));
    OFICINA.horariosTexto = textoHorarios(c.horarios);
  }
  if (c.vagas) OFICINA.vagas = c.vagas;
  if (c.campanha) OFICINA.campanha = c.campanha;
  SERVICOS.forEach((sv) => { const v = (c.servicos || {})[sv.slug]; if (v) { if (v.resumo) sv.resumo = v.resumo; sv.preco = v.preco || ""; } });
  PACOTES.forEach((pc) => { const v = (c.pacotes || {})[pc.id]; if (v) pc.preco = v.preco || ""; });
}

const GALERIA = [
  ["oficina", "estrutura", "Área de serviço com o carro no elevador"],
  ["diagnostico", "equipamentos", "Diagnóstico com scanner"],
  ["embaixo", "servicos", "Inspeção por baixo do carro"],
  ["ferramentas", "equipamentos", "Painel de ferramentas"],
  ["elevador", "estrutura", "Elevadores e área de trabalho"],
  ["roda", "servicos", "Aperto das rodas"],
  ["tecnicoMotor", "servicos", "Conferência do motor"],
  ["bancada", "estrutura", "Bancada e armário de ferramentas"],
  ["tecnicoTablet", "equipamentos", "Diagnóstico com tablet"],
  ["elevador2", "estrutura", "Carro no elevador"],
  ["capo", "servicos", "Capô aberto para revisão"],
  ["roda2", "servicos", "Serviço na roda e no freio"],
  ["oficinaMotor", "servicos", "Reparo no motor"],
  ["freios", "servicos", "Freio a disco"]
];
const CAT_GALERIA = [["todas", "Todas"], ["estrutura", "Estrutura"], ["equipamentos", "Equipamentos"], ["servicos", "Serviços"]];

const DICAS = [
  { slug: "revisao-antes-de-viajar", titulo: "Revisão antes de viajar: o que conferir", cat: "Viagem", foto: "estrada", data: "2026-12-14",
    resumo: "Pneus, freios, óleo, luzes e documentos. O checklist para pegar a estrada sem susto.",
    corpo: [
      ["p", "Viagem longa cobra do carro o que o trânsito da cidade esconde: horas de motor quente, freadas fortes em serra e peso extra no porta-malas. Uma revisão alguns dias antes dá tempo de resolver o que aparecer."],
      ["h2", "O que olhar"],
      ["ul", ["<strong>Pneus:</strong> calibragem com os pneus frios, incluindo o estepe, e profundidade dos sulcos. O limite legal no Brasil é 1,6 mm.", "<strong>Freios:</strong> espessura das pastilhas, estado dos discos e nível do fluido.", "<strong>Óleo e arrefecimento:</strong> nível do óleo, prazo da troca e nível do líquido do radiador.", "<strong>Luzes e palhetas:</strong> faróis, setas, luz de freio e limpadores funcionando.", "<strong>Bateria:</strong> se ela já deu sinal de fraqueza, teste antes de sair."]],
      ["h2", "Itens obrigatórios"],
      ["p", "Confira se estão no carro o triângulo, o macaco e a chave de roda, além do documento do veículo em dia."],
      ["h2", "Quando levar à oficina"],
      ["p", "O ideal é uma semana antes da viagem. Assim, se precisar trocar alguma peça, dá tempo de chegar sem correria."]
    ] },
  { slug: "luz-da-injecao-acesa", titulo: "Luz da injeção acesa: o que fazer", cat: "Motor", foto: "painel", data: "2026-12-14",
    resumo: "Piscando ou fixa? Cada uma pede uma atitude diferente. Veja como agir.",
    corpo: [
      ["p", "A luz da injeção, aquela com o desenho de um motor, acende quando a central do carro registra alguma falha. Ela não diz qual é o problema, só avisa que existe um."],
      ["h2", "Se a luz estiver piscando"],
      ["p", "Em geral indica falha de combustão, que pode danificar o catalisador. Reduza a velocidade, evite acelerar forte e procure a oficina o quanto antes. Se o motor estiver falhando muito, pare em local seguro."],
      ["h2", "Se a luz estiver acesa fixa"],
      ["p", "O carro pode seguir rodando com cuidado, mas não deixe para depois. Falhas pequenas, como um sensor com defeito, aumentam o consumo e podem virar problema maior."],
      ["h2", "Como a oficina descobre a causa"],
      ["p", "Com um scanner ligado na tomada de diagnóstico do carro, o mecânico lê o código da falha. O código aponta o sistema com problema e o diagnóstico confirma qual peça está causando. Por isso não vale trocar peça no chute."]
    ] },
  { slug: "quando-trocar-o-oleo", titulo: "Troca de óleo: de quanto em quanto tempo?", cat: "Óleo", foto: "oleo", data: "2026-12-14",
    resumo: "Quilometragem, prazo e uso severo. Entenda o que o manual do seu carro quer dizer.",
    corpo: [
      ["p", "Cada carro tem o seu intervalo de troca, e ele está no manual. Normalmente vem em quilômetros e em meses, e vale o que acontecer primeiro."],
      ["h2", "O que é uso severo"],
      ["p", "Muitos manuais têm um intervalo menor para uso severo. Entram aí trajetos curtos todos os dias, muito trânsito parado, estrada de terra e poeira. Boa parte do uso na cidade se encaixa nisso."],
      ["h2", "Por que trocar o filtro junto"],
      ["p", "O filtro segura a sujeira que circula com o óleo. Óleo novo com filtro velho volta a sujar mais rápido."],
      ["h2", "Como conferir o nível em casa"],
      ["ul", ["Carro em lugar plano e motor desligado há alguns minutos.", "Puxe a vareta, limpe, coloque de volta e puxe de novo.", "O óleo deve ficar entre as marcas de mínimo e máximo."]],
      ["p", "Se o nível baixa entre uma troca e outra, ou se o óleo aparece muito escuro antes do prazo, vale mostrar para o mecânico."]
    ] },
  { slug: "sinais-de-freio-gasto", titulo: "Sinais de que o freio precisa de atenção", cat: "Freios", foto: "freios", data: "2026-12-14",
    resumo: "Chiado, pedal mole, carro puxando. Os avisos que o freio dá antes de falhar.",
    corpo: [
      ["p", "O freio costuma avisar antes de dar problema sério. O segredo é não se acostumar com o aviso."],
      ["h2", "Os sinais mais comuns"],
      ["ul", ["<strong>Chiado metálico</strong> ao frear, que pode ser o indicador de desgaste da pastilha.", "<strong>Pedal baixo ou esponjoso</strong>, que pode indicar ar no sistema ou fluido velho.", "<strong>Carro puxando para um lado</strong> na freada.", "<strong>Volante ou pedal tremendo</strong>, sinal comum de disco empenado.", "<strong>Luz de freio acesa</strong> no painel com o freio de mão solto."]],
      ["h2", "E o fluido de freio?"],
      ["p", "O fluido absorve umidade do ar com o tempo, o que reduz a eficiência da frenagem. Muitos fabricantes pedem a troca a cada dois anos, mas o prazo do seu carro está no manual."],
      ["h2", "Não espere o barulho piorar"],
      ["p", "Pastilha usada até o fim risca o disco, e aí o serviço fica mais caro. Conferir cedo sai mais barato e é mais seguro."]
    ] }
];

const FAQ = [
  ["atendimento", "Qual o horário de atendimento?", "Aberto 24 horas, todos os dias.", false],
  ["atendimento", "Preciso marcar horário?", "É melhor chamar antes no WhatsApp ou agendar pelo site para garantir a vaga.", true],
  ["atendimento", "Como funciona o agendamento pelo site?", "Você escolhe o serviço, o carro, o dia e o horário que prefere. O pedido vai pronto para o WhatsApp da oficina, que confirma a vaga com você.", false],
  ["atendimento", "Posso acompanhar o serviço?", "A oficina pode mandar notícias e fotos pelo WhatsApp enquanto o carro está lá.", true],
  ["atendimento", "Como cancelo ou remarco?", "Avise pelo WhatsApp, na mesma conversa do agendamento.", false],
  ["orcamento", "O orçamento tem algum custo?", "Resposta a confirmar com a oficina (por exemplo: o orçamento é gratuito, ou o diagnóstico com scanner tem uma taxa).", true],
  ["orcamento", "Como funciona o orçamento?", "Você conta o problema, a oficina avalia o carro e passa o que precisa ser feito e o valor. O serviço só começa depois da sua aprovação.", true],
  ["orcamento", "Quais formas de pagamento vocês aceitam?", "Resposta a confirmar com a oficina (Pix, dinheiro, débito, crédito, parcelamento).", true],
  ["orcamento", "O serviço tem garantia?", "Resposta a confirmar com a oficina (prazo de garantia das peças e da mão de obra).", true],
  ["servicos", "Vocês atendem quais carros?", "Resposta a confirmar com a oficina (nacionais, importados, flex, diesel).", true],
  ["servicos", "Quanto tempo demora um serviço?", "Depende do serviço e da disponibilidade das peças. A previsão vem junto com o orçamento.", true],
  ["servicos", "Posso levar minhas próprias peças?", "Resposta a confirmar com a oficina.", true],
  ["localizacao", "Onde fica a oficina?", "Na R. Geny Martins Reinaldth, Nova Andradina – MS, CEP 79756-078.", false],
  ["localizacao", "Tem estacionamento?", "Resposta a confirmar com a oficina.", true]
];
const CAT_FAQ = [["todas", "Todas"], ["atendimento", "Atendimento"], ["orcamento", "Orçamento e pagamento"], ["servicos", "Serviços"], ["localizacao", "Localização"]];
const MARCAS_CARRO = ["Chevrolet", "Fiat", "Volkswagen", "Ford", "Toyota", "Hyundai", "Renault", "Honda", "Jeep", "Nissan", "Peugeot", "Citroën", "Mitsubishi", "Kia", "BYD", "Caoa Chery", "Ram", "Outra"];
const MODELOS = {
  Chevrolet: ["Onix", "Onix Plus", "Prisma", "Celta", "Corsa", "Classic", "Cobalt", "Spin", "Tracker", "S10", "Cruze", "Montana", "Agile", "Astra", "Vectra", "Meriva", "Captiva", "Equinox"],
  Fiat: ["Uno", "Mobi", "Argo", "Cronos", "Palio", "Siena", "Grand Siena", "Strada", "Toro", "Pulse", "Fastback", "Doblò", "Punto", "Idea", "Fiorino", "Palio Weekend"],
  Volkswagen: ["Gol", "Voyage", "Fox", "Polo", "Virtus", "T-Cross", "Nivus", "Saveiro", "up!", "Golf", "Jetta", "Taos", "Amarok", "Parati", "Kombi", "SpaceFox"],
  Ford: ["Ka", "Ka Sedan", "Fiesta", "Focus", "EcoSport", "Ranger", "Fusion", "Territory", "Maverick", "Courier"],
  Toyota: ["Corolla", "Corolla Cross", "Etios", "Yaris", "Hilux", "SW4", "RAV4"],
  Hyundai: ["HB20", "HB20S", "Creta", "Tucson", "i30", "ix35", "Santa Fe"],
  Renault: ["Kwid", "Sandero", "Logan", "Duster", "Oroch", "Captur", "Clio", "Symbol", "Stepway", "Kardian"],
  Honda: ["Civic", "City", "Fit", "HR-V", "WR-V", "CR-V"],
  Jeep: ["Renegade", "Compass", "Commander"],
  Nissan: ["Kicks", "Versa", "March", "Sentra", "Frontier", "Livina"],
  Peugeot: ["208", "2008", "207", "206", "307", "3008", "Partner"],
  "Citroën": ["C3", "C4 Cactus", "Aircross", "C4 Lounge", "Xsara Picasso", "Basalt"],
  Mitsubishi: ["L200", "Pajero", "Outlander", "ASX", "Lancer", "Eclipse Cross"],
  Kia: ["Sportage", "Cerato", "Picanto", "Soul", "Sorento"],
  BYD: ["Dolphin", "Dolphin Mini", "Song Plus", "Seal", "King", "Yuan Plus"],
  "Caoa Chery": ["Tiggo 5x", "Tiggo 7", "Tiggo 8", "Arrizo 6", "QQ"],
  Ram: ["Rampage", "1500", "2500"]
};
const SINTOMAS = ["Barulho", "Luz acesa no painel", "Motor falhando", "Freio estranho", "Ar não gela", "Vazamento", "Difícil de ligar", "Cheiro de queimado", "Volante tremendo ou puxando"];

/* ========================================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ic = (nome, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${nome}"/></svg>`;
const conf = (sim) => (sim ? ' class="confirmar"' : "");
const servPorSlug = (s) => SERVICOS.find((x) => x.slug === s);
const reduzMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
const enderecoCompleto = `${OFICINA.endereco} · ${OFICINA.bairro ? OFICINA.bairro + ", " : ""}${OFICINA.cidade} · ${OFICINA.cep}`;
const consultaMapa = encodeURIComponent("borracharia e oficina móvel do GG 24h, Nova Andradina - MS");
const LINKS = {
  mapa: "https://www.google.com/maps/search/?api=1&query=" + consultaMapa,
  rota: "https://www.google.com/maps/dir/?api=1&destination=" + consultaMapa,
  google: "https://www.google.com/maps/search/?api=1&query=" + consultaMapa,
  ligar: "tel:" + OFICINA.telefoneLink
};
const MSG = {
  orcamento: "Olá! Vim pelo site da oficina e queria um orçamento para o meu carro.",
  contato: "Olá! Vim pelo site da oficina.",
  duvida: "Olá! Vim pelo site da oficina e tenho uma dúvida.",
  viagem: "Olá! Vim pelo site da oficina e quero fazer o check-up antes de viajar."
};
const linkZap = (msg) => "https://wa.me/" + OFICINA.whatsapp + "?text=" + encodeURIComponent(msg || MSG.orcamento);
const abreFora = (a) => { a.target = "_blank"; a.rel = "noopener"; };

/* =========================================================================
   Animações ao rolar: revelar e contar números
   ========================================================================= */
const obs = "IntersectionObserver" in window ? new IntersectionObserver((ents) => ents.forEach((en) => {
  if (!en.isIntersecting) return;
  en.target.classList.add("visto"); obs.unobserve(en.target);
  $$("[data-conta]", en.target).concat(en.target.matches("[data-conta]") ? [en.target] : []).forEach(conta);
  $$("[data-largura]", en.target).forEach((b) => (b.style.width = b.dataset.largura + "%"));
}), { threshold: 0, rootMargin: "0px 0px -8% 0px" }) : null;
function observaRevela(raiz = document) {
  const alvos = $$(".revela, .revela-img, .processo li, [data-conta], .nota-google, .numeros", raiz);
  if (!obs) { alvos.forEach((a) => a.classList.add("visto")); return; }
  alvos.forEach((a) => { if (!a.classList.contains("visto")) obs.observe(a); });
}
function conta(el) {
  if (el.dataset.contou) return; el.dataset.contou = 1;
  const fim = parseFloat(el.dataset.conta), dec = +el.dataset.dec || 0, fmt = (v) => v.toFixed(dec).replace(".", ",");
  if (reduzMovimento) { el.textContent = fmt(fim); return; }
  const t0 = performance.now(), dur = 1400;
  const passo = (t) => { const p = Math.min(1, (t - t0) / dur), e = 1 - (1 - p) ** 3; el.textContent = fmt(fim * e); if (p < 1) requestAnimationFrame(passo); };
  requestAnimationFrame(passo);
}

/* ---------- rascunho ---------- */
if (!OFICINA.rascunho) document.body.classList.add("sem-rascunho");
else $("#topo").prepend($(".aviso-rascunho"));

/* ---------- com servidor: pedidos pelo site ---------- */
function aplicaTextos(raiz, modo, attr = "txtSite") {
  const sel = attr === "txtSite" ? "[data-txt-site]" : "[data-txt-servidor]";
  $$(sel, raiz).forEach((el) => {
    if (el.dataset.txtOriginal === undefined) el.dataset.txtOriginal = el.textContent;
    el.textContent = modo === "site" ? el.dataset[attr] : el.dataset.txtOriginal;
  });
}
if (SERVIDOR) {
  document.body.classList.add("com-servidor");
  $$("[data-so-servidor]").forEach((el) => (el.hidden = false));
  $$("[data-sem-servidor]").forEach((el) => el.remove());
  aplicaTextos(document, "site", "txtServidor");
}

/* ---------- textos simples ---------- */
const CAMPOS = { ...OFICINA, enderecoCompleto, ano: new Date().getFullYear() };
$$("[data-campo]").forEach((el) => { const v = CAMPOS[el.dataset.campo]; if (v !== undefined && v !== "") el.textContent = v; });
$$("[data-se-tiver]").forEach((el) => { if (!OFICINA[el.dataset.seTiver]) el.remove(); });
$$("[data-estrelas]").forEach((el) => (el.innerHTML = ic("estrela").repeat(5)));
$("#creditos").textContent = CREDITOS;

/* links */
function ligaLinks(raiz = document) {
  $$("[data-zap]", raiz).forEach((a) => { a.href = linkZap(MSG[a.dataset.zap]); abreFora(a); });
  $$("[data-link]", raiz).forEach((a) => { a.href = LINKS[a.dataset.link]; if (a.dataset.link !== "ligar") abreFora(a); });
}

/* redes sociais */
const sociais = [["instagram", "insta", "Instagram"], ["facebook", "face", "Facebook"], ["youtube", "youtube", "YouTube"]].filter(([k]) => OFICINA[k]);
if (sociais.length) $("#sociais").innerHTML = sociais.map(([k, i, n]) => `<a href="${esc(OFICINA[k])}" target="_blank" rel="noopener" aria-label="${n}">${ic(i)}</a>`).join("");
else $("#sociais").remove();

/* ---------- fotos com carregamento suave ---------- */
function colocaFoto(fig, url) {
  const img = $("img", fig);
  if (!img) return;
  if (!url) { fig.classList.add("carregou"); return; }
  const pronto = () => fig.classList.add("carregou");
  img.addEventListener("load", pronto, { once: true });
  img.addEventListener("error", pronto, { once: true });
  if (img.getAttribute("src") !== url) img.src = url;
  if (img.complete && img.naturalWidth) pronto();
}
const fotoHTML = (chave, alt = "", extra = "") => `<figure class="foto" data-foto="${chave}" ${extra}><img alt="${esc(alt)}" loading="lazy" decoding="async"></figure>`;
function ligaFotos(raiz = document) { $$("[data-foto]", raiz).forEach((f) => colocaFoto(f, FOTOS[f.dataset.foto])); }

/* ---------- horário e "aberto agora" ---------- */
const DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
function agoraNaOficina() {
  try {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: OFICINA.fusoHorario, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23", weekday: "short" }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    const dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday);
    return { ano: +p.year, mes: +p.month - 1, dia: +p.day, semana: dia, hora: +p.hour + +p.minute / 60 };
  } catch (e) {
    const d = new Date();
    return { ano: d.getFullYear(), mes: d.getMonth(), dia: d.getDate(), semana: d.getDay(), hora: d.getHours() + d.getMinutes() / 60 };
  }
}
const horaCurta = (v) => String(+v.slice(0, 2)) + "h" + (v.slice(3) !== "00" ? v.slice(3) : "");
const fmtHora = (h) => Math.floor(h) + "h" + (h % 1 ? String(Math.round((h % 1) * 60)).padStart(2, "0") : "");
function statusAgora() {
  const a = agoraNaOficina();
  const hoje = OFICINA.horarios[a.semana] || [];
  const turno = hoje.find(([i, f]) => a.hora >= i && a.hora < f);
  if (turno) return { aberto: true, texto: turno[0] === 0 && turno[1] >= 24 ? "Aberto agora · 24 horas" : "Aberto agora · fecha às " + fmtHora(turno[1]) };
  const prox = hoje.find(([i]) => i > a.hora);
  if (prox) return { aberto: false, texto: "Fechado agora · abre hoje às " + fmtHora(prox[0]) };
  for (let k = 1; k <= 7; k++) {
    const d = (a.semana + k) % 7, t = OFICINA.horarios[d] || [];
    if (t.length) return { aberto: false, texto: "Fechado agora · abre " + (k === 1 ? "amanhã" : DIAS[d]) + " às " + fmtHora(t[0][0]) };
  }
  return { aberto: false, texto: "Fechado" };
}
function atualizaStatus() {
  const s = statusAgora();
  $$("[data-status]").forEach((el) => { el.classList.toggle("aberto", s.aberto); el.classList.toggle("fechado", !s.aberto); $("span", el).textContent = s.texto; });
}
atualizaStatus(); setInterval(atualizaStatus, 60000);
const hojeIdx = agoraNaOficina().semana;
$$("[data-horarios]").forEach((ul) => {
  ul.innerHTML = OFICINA.horariosTexto.map(([d, h, dias]) => {
    const eHoje = dias ? dias.includes(hojeIdx) : (d === "Sábado" && hojeIdx === 6) || (d === "Domingo" && hojeIdx === 0) || (d === "Segunda a sexta" && hojeIdx >= 1 && hojeIdx <= 5) || d === "Todos os dias";
    return `<li${eHoje ? ' class="hoje"' : ""}><span>${d}</span><span>${h}</span></li>`;
  }).join("");
});

/* ---------- conteúdo das listas ---------- */
$("#lista-diferenciais").innerHTML = DIFERENCIAIS.map(([i, t, s]) => `<li>${ic(i)}<div><b>${t}</b><span>${s}</span></div></li>`).join("");
$("#sub-servicos").innerHTML = SERVICOS.map((s) => `<li><a href="#servico-${s.slug}" data-rota="servico-${s.slug}">${ic(s.icone)}${s.nome}</a></li>`).join("") + `<li><a href="#servicos" data-rota="servicos">${ic("lista")}Ver todos os serviços</a></li>`;
$("#rodape-servicos").innerHTML = SERVICOS.map((s) => `<li><a href="#servico-${s.slug}">${s.nome}</a></li>`).join("");

const cardServ = (s) => `
  <article class="card-serv revela" data-cat="${s.cat}">
    ${fotoHTML(s.foto, "")}
    <div class="corpo">
      <span class="icone" aria-hidden="true">${ic(s.icone, "ic-g")}</span>
      <h3>${s.nome}</h3>
      <p>${esc(s.resumo)}</p>${s.preco ? `<div class="preco-serv">${esc(s.preco)}</div>` : ""}
      <ul>${s.beneficios.slice(0, 2).map((b) => `<li>${ic("check")}${b[1]}</li>`).join("")}</ul>
      <div class="acoes">
        <a class="link-seta" href="#servico-${s.slug}">Saiba mais ${ic("seta", "ic-p")}</a>
        <a class="orc" href="#orcamento" data-orc-serv="${s.slug}" aria-label="Pedir orçamento de ${s.nome}">${ic("lista", "ic-p")}Orçamento</a>
      </div>
    </div>
    <a class="cobre" href="#servico-${s.slug}" tabindex="-1" aria-hidden="true"></a>
  </article>`;
$("#grade-inicio").innerHTML = SERVICOS.map(cardServ).join("");
$("#grade-servicos").innerHTML = SERVICOS.map(cardServ).join("");

/* abas genéricas (serviços, galeria, dicas, dúvidas) */
function criaAbas(cont, lista, aoEscolher) {
  cont.innerHTML = lista.map(([v, n], i) => `<button class="aba" type="button" role="tab" aria-selected="${i === 0}" data-v="${v}">${n}</button>`).join("");
  cont.addEventListener("click", (e) => {
    const b = e.target.closest(".aba"); if (!b) return;
    $$(".aba", cont).forEach((x) => x.setAttribute("aria-selected", x === b));
    aoEscolher(b.dataset.v);
  });
  cont.addEventListener("keydown", (e) => {
    if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
    const abas = $$(".aba", cont), i = abas.indexOf(document.activeElement);
    if (i < 0) return;
    const n = abas[(i + (e.key === "ArrowRight" ? 1 : -1) + abas.length) % abas.length];
    n.focus(); n.click();
  });
}
criaAbas($("#abas-servicos"), CATEGORIAS, (v) => {
  $$("#grade-servicos .card-serv").forEach((c) => { c.hidden = v !== "todos" && c.dataset.cat !== v; });
});

/* processo, especialidades, valores, estrutura, números */
$$("[data-processo]").forEach((ol) => (ol.innerHTML = PROCESSO.map(([t, p]) => `<li><h3>${t}</h3><p>${p}</p></li>`).join("")));
$("#lista-especialidades-inicio").innerHTML = ESPECIALIDADES.slice(0, 4).map(([i, t, p, c]) => `<li>${ic(i)}<div><b${conf(c)}>${t}</b>${p}</div></li>`).join("");
$("[data-especialidades]").innerHTML = ESPECIALIDADES.map(([i, t, p, c]) => `<div class="cartao revela">${ic(i)}<h3${conf(c)}>${t}</h3><p>${p}</p></div>`).join("");
$("[data-valores]").innerHTML = VALORES.map(([i, t, p]) => `<div class="cartao revela">${ic(i)}<h3>${t}</h3><p class="confirmar">${p}</p></div>`).join("");
$("[data-estrutura]").innerHTML = ESTRUTURA.map(([i, t, p]) => `<li>${ic(i)}<div><b class="confirmar">${t}</b>${p}</div></li>`).join("");
$("[data-numeros]").innerHTML = [
  [OFICINA.nota, "de nota no Google", 1], [OFICINA.totalAvaliacoes, "avaliações de clientes", 0],
  [SERVICOS.length, "serviços num lugar só", 0], [6, "dias de atendimento por semana", 0]
].map(([n, t, dec]) => `<div><strong data-conta="${String(n).replace(",", ".")}" data-dec="${dec}">${n}</strong><span>${t}</span></div>`).join("");

/* marcas */
const contMarcas = $("[data-marcas]");
if (OFICINA.marcasAtendidas.length) contMarcas.innerHTML = `<div class="marcas">${OFICINA.marcasAtendidas.map((m) => `<span>${esc(m)}</span>`).join("")}</div>`;
else if (OFICINA.rascunho) contMarcas.innerHTML = `<div class="vazio">${ic("info")}Lista a confirmar. Só entram as marcas que a oficina realmente atende.</div>`;
else contMarcas.closest(".secao").remove();

/* equipe */
const contEquipe = $("[data-equipe]");
if (OFICINA.equipe.length) {
  contEquipe.innerHTML = OFICINA.equipe.map((p) => `<div class="pessoa">${p.foto ? `<figure class="foto avatar" style="border-radius:0"><img src="${esc(p.foto)}" alt="${esc(p.nome)}" loading="lazy"></figure>` : `<div class="avatar">${ic("pessoa")}</div>`}<div class="corpo"><h3>${esc(p.nome)}</h3><div class="cargo">${esc(p.cargo)}</div><p>${esc(p.texto || "")}</p></div></div>`).join("");
} else if (OFICINA.rascunho) {
  contEquipe.innerHTML = [["Responsável técnico", "Experiência, especialidade e certificações reais entram aqui."], ["Mecânico", "Foto profissional, nome e há quanto tempo trabalha na oficina."], ["Atendimento", "Quem recebe o carro e responde no WhatsApp."]]
    .map(([c, t]) => `<div class="pessoa revela"><div class="avatar">${ic("pessoa")}</div><div class="corpo"><h3 class="confirmar">Nome a confirmar</h3><div class="cargo">${c}</div><p>${t}</p></div></div>`).join("");
} else contEquipe.innerHTML = `<div class="vazio">${ic("pessoas")}Em breve, a apresentação da equipe.</div>`;

/* pacotes */
$$("[data-pacotes]").forEach((c) => {
  c.innerHTML = PACOTES.map((p) => `
    <div class="pacote revela${p.destaque ? " destaque" : ""}" data-pacote="${p.id}">
      <h3>${p.nome}</h3><div class="para">${p.para}</div>
      <ul>${p.itens.map((i) => `<li>${ic("check")}<span class="confirmar">${i}</span></li>`).join("")}</ul>
      <div class="preco">${p.preco ? esc(p.preco) : "Preço sob orçamento"}</div>
      <a class="btn ${p.destaque ? "btn-laranja" : "btn-escuro"}" href="${linkZap("Olá! Vim pelo site da oficina e queria um orçamento do pacote " + p.nome + ".")}" target="_blank" rel="noopener">${ic("zap")}Pedir orçamento</a>
      <a class="btn btn-contorno" href="#agendar" data-preseleciona="revisao">Agendar</a>
    </div>`).join("");
});

/* avaliações (só a nota real, nada inventado) */
$$("[data-nota-google]").forEach((c) => {
  const n = parseFloat(OFICINA.nota.replace(",", "."));
  c.innerHTML = `<div class="nota-google">
      <div class="grande" data-conta="${n}" data-dec="1">${OFICINA.nota}</div>
      <div><span class="estrelas">${ic("estrela").repeat(5)}</span><p>Média de <b>${OFICINA.totalAvaliacoes} avaliações</b> na ficha da oficina no Google.</p><div class="barra-nota" aria-hidden="true"><i data-largura="${(n / 5) * 100}"></i></div></div>
      <a class="btn btn-escuro" data-link="google">Ler as avaliações no Google ${ic("seta")}</a>
    </div>`;
});

/* galeria */
$("#faixa-galeria").innerHTML = GALERIA.slice(0, 4).map(([f, , l], i) => `<button type="button" class="revela" data-abre-galeria="${i}" style="border:0;padding:0;background:none;cursor:zoom-in" aria-label="Ampliar: ${esc(l)}">${fotoHTML(f, l)}</button>`).join("");
function montaGaleria(cat) {
  const itens = GALERIA.map((g, i) => [g, i]).filter(([g]) => cat === "todas" || g[1] === cat);
  $("#grade-galeria").innerHTML = itens.length
    ? itens.map(([[f, , l], i]) => `<button type="button" data-abre-galeria="${i}" aria-label="Ampliar: ${esc(l)}">${fotoHTML(f, l)}<span class="legenda-foto">${esc(l)}</span></button>`).join("")
    : `<div class="vazio">${ic("camera")}Nenhuma foto nesta categoria ainda.</div>`;
  ligaFotos($("#grade-galeria"));
  galeriaAtual = itens.map(([, i]) => i);
}
let galeriaAtual = GALERIA.map((_, i) => i);
criaAbas($("#abas-galeria"), CAT_GALERIA, montaGaleria);
montaGaleria("todas");

/* lightbox */
const lb = $("#lightbox"), lbImg = $("img", lb), lbCap = $("figcaption", lb);
let lbPos = 0, lbLista = [], lbVoltaFoco = null;
function abreLightbox(idx, lista) {
  lbLista = lista; lbPos = Math.max(0, lista.indexOf(idx)); lbVoltaFoco = document.activeElement;
  mostraLb(); lb.classList.add("aberto"); document.body.style.overflow = "hidden"; $(".lb-fechar", lb).focus();
}
function mostraLb() {
  const [f, , l] = GALERIA[lbLista[lbPos]];
  lbImg.classList.remove("zoom"); lbImg.src = FOTOS[f]; lbImg.alt = l;
  lbCap.textContent = `${l} · ${lbPos + 1} de ${lbLista.length}`;
}
function fechaLb() { lb.classList.remove("aberto"); document.body.style.overflow = ""; lbVoltaFoco && lbVoltaFoco.focus(); }
const passaLb = (d) => { lbPos = (lbPos + d + lbLista.length) % lbLista.length; mostraLb(); };
$(".lb-fechar", lb).onclick = fechaLb; $(".lb-ant", lb).onclick = () => passaLb(-1); $(".lb-prox", lb).onclick = () => passaLb(1);
lbImg.onclick = () => lbImg.classList.toggle("zoom");
lb.addEventListener("click", (e) => { if (e.target === lb) fechaLb(); });
document.addEventListener("keydown", (e) => {
  if (!lb.classList.contains("aberto")) return;
  if (e.key === "Escape") fechaLb(); if (e.key === "ArrowRight") passaLb(1); if (e.key === "ArrowLeft") passaLb(-1);
  if (e.key === "Tab") { const f = $$("button", lb); const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
});
let toqueX = null;
lb.addEventListener("touchstart", (e) => (toqueX = e.touches[0].clientX), { passive: true });
lb.addEventListener("touchend", (e) => { if (toqueX === null) return; const dx = e.changedTouches[0].clientX - toqueX; if (Math.abs(dx) > 50) passaLb(dx < 0 ? 1 : -1); toqueX = null; });
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-abre-galeria]"); if (!b) return;
  const idx = +b.dataset.abreGaleria;
  abreLightbox(idx, b.closest("#grade-galeria") ? galeriaAtual : GALERIA.map((_, i) => i));
});

/* dicas */
const lerMin = (d) => Math.max(1, Math.round(JSON.stringify(d.corpo).replace(/<[^>]+>/g, "").split(/\s+/).length / 200));
const dataBR = (iso) => { const [a, m, d] = iso.split("-"); return `${d}/${m}/${a}`; };
const cardDica = (d) => `<a class="card-dica revela" href="#dica-${d.slug}">${fotoHTML(d.foto, "")}<div class="corpo"><div class="meta"><span>${d.cat}</span><span>${ic("relogio")}${lerMin(d)} min de leitura</span></div><h3>${d.titulo}</h3><p>${d.resumo}</p></div></a>`;
$("#dicas-inicio").innerHTML = DICAS.map(cardDica).join("");
const catsDicas = [["todas", "Todas"], ...[...new Set(DICAS.map((d) => d.cat))].map((c) => [c, c])];
function montaDicas(cat) {
  $("#grade-dicas").innerHTML = DICAS.filter((d) => cat === "todas" || d.cat === cat).map(cardDica).join("");
  ligaFotos($("#grade-dicas")); observaRevela($("#grade-dicas"));
}
criaAbas($("#abas-dicas"), catsDicas, montaDicas);
montaDicas("todas");

/* carrossel de dicas na página inicial */
$$("[data-nav-carrossel]").forEach((nav) => {
  const trilho = document.getElementById(nav.dataset.navCarrossel);
  const [ant, prox] = $$("button", nav);
  const passo = () => (trilho.firstElementChild ? trilho.firstElementChild.getBoundingClientRect().width + 20 : 300);
  const atualiza = () => { ant.disabled = trilho.scrollLeft < 8; prox.disabled = trilho.scrollLeft + trilho.clientWidth >= trilho.scrollWidth - 8; };
  nav.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) trilho.scrollBy({ left: passo() * +b.dataset.dir, behavior: reduzMovimento ? "auto" : "smooth" }); });
  trilho.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") { e.preventDefault(); prox.click(); } if (e.key === "ArrowLeft") { e.preventDefault(); ant.click(); } });
  trilho.addEventListener("scroll", atualiza, { passive: true });
  addEventListener("resize", atualiza); setTimeout(atualiza, 50);
});

/* dúvidas: busca + assuntos + acordeão */
const faqHTML = (lista, termo = "") => lista.map(([, q, a, c]) => {
  const marca = (t) => termo ? esc(t).replace(new RegExp("(" + termo.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi"), "<mark>$1</mark>") : esc(t);
  return `<details><summary>${marca(q)}<span class="mais" aria-hidden="true">${ic("x", "ic-p")}</span></summary><div class="resp"><p${conf(c)}>${marca(a)}</p></div></details>`;
}).join("");
$("[data-faq-inicio]").innerHTML = faqHTML(FAQ.filter((_, i) => [0, 2, 6, 12].includes(i)));
let faqCat = "todas";
const semAcento = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
function filtraFaq() {
  const termo = $("#busca-faq").value.trim();
  const t = semAcento(termo);
  const lista = FAQ.filter(([c, q, a]) => (faqCat === "todas" || c === faqCat) && (!t || semAcento(q + " " + a).includes(t)));
  $("#lista-faq").innerHTML = faqHTML(lista, termo && /^[\p{L}\p{N} ]+$/u.test(termo) ? termo : "");
  $("#faq-vazio").hidden = lista.length > 0;
  if (t && lista.length) $$("#lista-faq details").slice(0, 3).forEach((d) => (d.open = true));
}
criaAbas($("#abas-faq"), CAT_FAQ, (v) => { faqCat = v; filtraFaq(); });
$("#busca-faq").addEventListener("input", filtraFaq);
filtraFaq();

/* campanha */
const camp = OFICINA.campanha;
if (!camp.ativa) $("#bloco-campanha").remove();
else { $('[data-campanha="titulo"]').textContent = camp.titulo; $('[data-campanha="texto"]').textContent = camp.texto; $('[data-campanha="agendar"]').dataset.preseleciona = "revisao"; }

/* ---------- página de um serviço ---------- */
function preencheServico(s) {
  const pg = $("#pagina-servico");
  $("#sv-titulo").textContent = s.nome; $("#sv-trilha").textContent = s.nome; $("#sv-resumo").textContent = s.resumo;
  let svPreco = $("#sv-preco");
  if (!svPreco) { svPreco = document.createElement("p"); svPreco.id = "sv-preco"; svPreco.className = "preco-serv"; $("#sv-resumo").after(svPreco); }
  svPreco.textContent = s.preco || ""; svPreco.hidden = !s.preco;
  $("#sv-descricao").textContent = s.descricao;
  const f = $("#sv-foto"); f.classList.remove("carregou"); colocaFoto(f, FOTOS[s.foto]);
  $("#sv-sinais").innerHTML = s.sinais.map((x) => `<li>${ic("alerta")}${x}</li>`).join("");
  $("#sv-faz").innerHTML = s.faz.map((x) => `<li>${ic("check-circ")}<span class="confirmar">${x}</span></li>`).join("");
  $("#sv-etapas").innerHTML = ETAPAS_PADRAO(s.nome).map(([t, p]) => `<li><b>${t}</b>${p}</li>`).join("");
  $("#sv-beneficios").innerHTML = s.beneficios.map(([i, t, p]) => `<div>${ic(i)}<b>${t}</b><span>${p}</span></div>`).join("");
  $("#sv-duvidas").innerHTML = faqHTML(s.duvidas.map(([q, a, c]) => ["", q, a, c]));
  $("#sv-relacionados").innerHTML = s.rel.map(servPorSlug).map((r) => `<a href="#servico-${r.slug}">${ic(r.icone, "ic-p")}${r.nome}</a>`).join("") + `<a href="#servicos">${ic("lista", "ic-p")}Todos os serviços</a>`;
  $("#sv-equip").innerHTML = s.equip.map((x) => `<li>${ic("check")}<span class="confirmar">${x}</span></li>`).join("");
  const msg = "Olá! Vim pelo site da oficina e queria um orçamento de " + s.nome.toLowerCase() + ".";
  $("#sv-zap2").href = linkZap(msg); abreFora($("#sv-zap2"));
  $("#sv-orc").dataset.orcServ = s.slug;
  ["#sv-agendar", "#sv-agendar2"].forEach((id) => { $(id).href = "#agendar"; $(id).dataset.preseleciona = s.slug; });
  observaRevela(pg);
}

/* ---------- página de uma dica ---------- */
function preencheDica(d) {
  $("#dc-titulo").textContent = d.titulo; $("#dc-trilha").textContent = d.titulo;
  $("#dc-meta").innerHTML = `<span>${d.cat}</span><span>${ic("calendario")}${dataBR(d.data)}</span><span>${ic("relogio")}${lerMin(d)} min de leitura</span><span>${ic("pessoa")}Equipe da oficina</span>`;
  const f = $("#dc-foto"); f.classList.remove("carregou"); colocaFoto(f, FOTOS[d.foto]);
  $("#dc-corpo").innerHTML = d.corpo.map(([t, c]) => t === "ul" ? `<ul>${c.map((i) => `<li>${i}</li>`).join("")}</ul>` : `<${t}>${c}</${t}>`).join("");
  $("#dc-outras").innerHTML = DICAS.filter((x) => x !== d).slice(0, 3).map(cardDica).join("");
  ligaFotos($("#dc-outras")); observaRevela($("#pagina-dica"));
  const url = location.href;
  $("#dc-compartilhar-zap").href = "https://wa.me/?text=" + encodeURIComponent(d.titulo + " " + url); abreFora($("#dc-compartilhar-zap"));
}
$("#dc-copiar").addEventListener("click", () => copia(location.href, "Link copiado"));

/* ---------- copiar e aviso (toast) ---------- */
let toastTimer;
function aviso(texto) { const t = $("#toast"); $("span", t).textContent = texto; t.classList.add("mostra"); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("mostra"), 2600); }
function copia(texto, ok) {
  const reserva = () => { const ta = document.createElement("textarea"); ta.value = texto; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.append(ta); ta.select(); let r = false; try { r = document.execCommand("copy"); } catch (e) {} ta.remove(); aviso(r ? ok : "Não deu para copiar. Selecione o texto e copie."); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(texto).then(() => aviso(ok), reserva); else reserva();
}

/* =========================================================================
   Assistentes em etapas (agendar e orçamento). Nada é salvo.
   ========================================================================= */
const opcaoHTML = (nome, valor, rotulo, icone, tipo) => `<label class="opcao"><input type="${tipo}" name="${nome}" value="${esc(valor)}"><span>${icone ? ic(icone) : ""}${rotulo}</span></label>`;
$$("[data-opcoes-servico]").forEach((c) => {
  const tipo = c.dataset.multiplo ? "checkbox" : "radio";
  c.innerHTML = SERVICOS.map((s) => opcaoHTML(c.dataset.opcoesServico, s.slug, s.nome, s.icone, tipo)).join("") +
    opcaoHTML(c.dataset.opcoesServico, "diagnostico", "Não sei, quero um diagnóstico", "scanner", tipo);
});
$("[data-sintomas]").innerHTML = SINTOMAS.map((s) => opcaoHTML("or-sintoma", s, s, "", "checkbox")).join("");
/* Campos do carro: dá para escrever ou abrir a lista pela seta (combobox acessível) */
const anoAtual = new Date().getFullYear();
const LISTA_ANOS = Array.from({ length: anoAtual + 1 - 1980 + 1 }, (_, i) => String(anoAtual + 1 - i));
const LISTA_MARCAS = MARCAS_CARRO.filter((m) => m !== "Outra");
const modelosDa = (marca) => {
  const k = Object.keys(MODELOS).find((m) => semAcento(m) === semAcento((marca || "").trim()));
  return k ? MODELOS[k] : [...new Set(Object.values(MODELOS).flat())].sort((a, b) => a.localeCompare(b, "pt-BR"));
};
const fonteCombo = (inp) => inp.dataset.combo === "marcas" ? LISTA_MARCAS : inp.dataset.combo === "anos" ? LISTA_ANOS : modelosDa($("#" + inp.dataset.marcaDe).value);
function iniciaCombo(inp) {
  const caixa = inp.parentElement, lista = $(".combo-lista", caixa), seta = $(".combo-seta", caixa);
  let itens = [], ativo = -1, calado = false;
  const fecha = () => { lista.hidden = true; inp.setAttribute("aria-expanded", "false"); inp.removeAttribute("aria-activedescendant"); ativo = -1; caixa.classList.remove("aberta"); };
  const marca = (i) => {
    ativo = i;
    $$("li", lista).forEach((li, k) => li.setAttribute("aria-selected", k === i));
    const li = $$("li", lista)[i];
    if (li) { inp.setAttribute("aria-activedescendant", li.id); if (li.scrollIntoView) li.scrollIntoView({ block: "nearest" }); } else inp.removeAttribute("aria-activedescendant");
  };
  const abre = (tudo) => {
    const t = semAcento(inp.value.trim());
    const fonte = fonteCombo(inp);
    itens = tudo || !t ? fonte : fonte.filter((x) => semAcento(x).includes(t)).sort((a, b) => semAcento(b).startsWith(t) - semAcento(a).startsWith(t));
    if (!itens.length) { fecha(); return; }
    lista.innerHTML = itens.slice(0, 80).map((x, i) => `<li role="option" id="${inp.id}-op${i}" aria-selected="false" data-i="${i}">${esc(x)}</li>`).join("");
    lista.hidden = false; inp.setAttribute("aria-expanded", "true"); caixa.classList.add("aberta");
    marca(itens.findIndex((x) => semAcento(x) === t));
  };
  const escolhe = (i) => {
    inp.value = itens[i]; fecha();
    calado = true; inp.dispatchEvent(new Event("input", { bubbles: true })); calado = false;
    inp.dispatchEvent(new Event("change", { bubbles: true }));
  };
  inp.addEventListener("input", () => { if (!calado && document.activeElement === inp) abre(false); });
  inp.addEventListener("keydown", (e) => {
    const n = $$("li", lista).length;
    if (e.key === "ArrowDown") { e.preventDefault(); if (lista.hidden) abre(true); else marca(Math.min(n - 1, ativo + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); if (!lista.hidden) marca(Math.max(0, ativo - 1)); }
    else if (e.key === "Enter") { if (!lista.hidden && ativo >= 0) { e.preventDefault(); escolhe(ativo); } }
    else if (e.key === "Escape") { if (!lista.hidden) { e.stopPropagation(); fecha(); } }
  });
  // ao sair do campo: se o que foi escrito bate com um item da lista, usa a grafia da lista
  inp.addEventListener("blur", () => setTimeout(() => {
    if (caixa.contains(document.activeElement)) return;
    fecha();
    const t = semAcento(inp.value.trim()), igual = fonteCombo(inp).find((x) => semAcento(x) === t);
    if (igual && igual !== inp.value) inp.value = igual;
  }, 150));
  seta.addEventListener("mousedown", (e) => e.preventDefault());
  seta.addEventListener("click", () => { if (lista.hidden) { inp.focus(); abre(true); } else fecha(); });
  lista.addEventListener("mousedown", (e) => e.preventDefault());
  lista.addEventListener("click", (e) => { const li = e.target.closest("li"); if (li) escolhe(+li.dataset.i); });
  if (inp.dataset.combo === "anos") inp.addEventListener("input", () => { const v = inp.value.replace(/\D/g, "").slice(0, 4); if (v !== inp.value) inp.value = v; });
}
$$("[data-combo]").forEach(iniciaCombo);
const anoValido = (v) => /^\d{4}$/.test(v) && +v >= 1950 && +v <= anoAtual + 1;
const nomeServ = (v) => (v === "diagnostico" ? "Diagnóstico (não sei o que é)" : servPorSlug(v).nome);
const marcados = (form, nome) => $$(`input[name="${nome}"]:checked`, form).map((i) => i.value);
const codigo = (pref) => pref + "-" + String(Math.floor(1000 + Math.random() * 9000));

function campoObrigatorio(el) {
  const ok = el.value.trim() !== "";
  el.closest(".campo").classList.toggle("erro", !ok);
  el.setAttribute("aria-invalid", !ok);
  return ok;
}
$$(".campo input[required], .campo select[required]").forEach((el) => el.addEventListener("input", () => el.closest(".campo").classList.contains("erro") && campoObrigatorio(el)));

function criaAssistente(form, cfg) {
  const etapas = $$(".etapa-assist", form);
  const nomes = $$(".passos-nomes li", form);
  const barra = $(".progresso i", form), prog = $(".progresso", form);
  const bVoltar = $("[data-voltar]", form), bAvancar = $("[data-avancar]", form), bEnviar = $("[data-enviar]", form);
  const bSite = $("[data-enviar-site]", form), etapaFim = $('[data-etapa="fim"]', form);
  if (SERVIDOR) bEnviar.classList.replace("btn-zap", "btn-contorno");
  let atual = 0;
  const vai = (i, foca = true) => {
    atual = i;
    etapas.forEach((e, k) => e.classList.toggle("atual", k === i));
    const fim = etapas[i].dataset.etapa === "fim", total = etapas.length - 1;
    nomes.forEach((n, k) => { n.classList.toggle("atual", k === i); n.classList.toggle("feito", k < i || fim); });
    const pct = fim ? 100 : Math.round((i / (total - 1)) * 100);
    barra.style.width = Math.max(pct, 6) + "%"; prog.setAttribute("aria-valuenow", pct);
    bVoltar.hidden = i === 0 || fim; bVoltar.style.visibility = i === 0 ? "hidden" : "";
    if (i === 0) bVoltar.hidden = false;
    const revisar = etapas[i].dataset.etapa === "revisar";
    bAvancar.hidden = revisar || fim; bEnviar.hidden = !revisar;
    if (bSite) bSite.hidden = !(revisar && SERVIDOR);
    $(".assist-rodape", form).hidden = fim;
    if (cfg.aoEntrar) cfg.aoEntrar(etapas[i].dataset.etapa);
    if (revisar) { cfg.resumo(); bEnviar.href = linkZap(cfg.mensagem()); abreFora(bEnviar); }
    if (foca) { const t = $("h3", etapas[i]); t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); form.scrollIntoView({ behavior: reduzMovimento ? "auto" : "smooth", block: "start" }); }
  };
  bAvancar.addEventListener("click", () => { if (cfg.valida(etapas[atual].dataset.etapa)) vai(atual + 1); });
  bVoltar.addEventListener("click", () => atual > 0 && vai(atual - 1));
  bEnviar.addEventListener("click", () => {
    const cod = cfg.codigoAtual();
    const reabrir = $(cfg.reabrir); reabrir.href = bEnviar.href; abreFora(reabrir);
    $(cfg.codigoEl).textContent = cod;
    aplicaTextos(etapaFim, "zap");
    setTimeout(() => vai(etapas.length - 1), 60);
  });
  if (bSite) bSite.addEventListener("click", async () => {
    const erroEnvio = $("[data-erro-envio]", form), rot = $("span", bSite);
    const nome = $(`#${cfg.pref}-nome`), zap = $(`#${cfg.pref}-zap`), consent = $(`#${cfg.pref}-consent`);
    const okNome = campoObrigatorio(nome);
    const dig = zap.value.replace(/\D/g, ""), okZap = dig.length >= 10 && dig.length <= 13;
    zap.closest(".campo").classList.toggle("erro", !okZap); zap.setAttribute("aria-invalid", !okZap);
    mostraErro(form, "consent", !consent.checked);
    if (!okNome) return nome.focus();
    if (!okZap) return zap.focus();
    if (!consent.checked) return consent.focus();
    erroEnvio.hidden = true; bSite.disabled = true; rot.textContent = "Enviando...";
    try {
      const r = await fetch("/api/pedidos", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...cfg.dadosServidor(), nome: nome.value.trim(), whatsapp: zap.value, consentimento: true, site: $('input[name="site"]', form).value })
      });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) {
        cfg.recebeCodigo(j.codigo);
        const reabrir = $(cfg.reabrir); reabrir.href = linkZap(cfg.mensagem()); abreFora(reabrir);
        $(cfg.codigoEl).textContent = j.codigo;
        aplicaTextos(etapaFim, "site");
        vai(etapas.length - 1);
      } else {
        erroEnvio.textContent = (j.erro || "Não deu para enviar agora.") + " Se preferir, mande pelo WhatsApp.";
        erroEnvio.hidden = false;
        if (j.ocupado && cfg.aoOcupado) cfg.aoOcupado();
      }
    } catch (e) {
      erroEnvio.textContent = "Sem conexão com o site agora. Tente de novo ou mande pelo WhatsApp.";
      erroEnvio.hidden = false;
    } finally { bSite.disabled = false; rot.textContent = "Enviar pedido"; }
  });
  form.addEventListener("submit", (e) => e.preventDefault());
  form.addEventListener("click", (e) => {
    const alt = e.target.closest("[data-ir-etapa]"); if (alt) vai(etapas.findIndex((x) => x.dataset.etapa === alt.dataset.irEtapa));
  });
  $(`[data-recomecar]`, form).addEventListener("click", () => { form.reset(); cfg.limpa && cfg.limpa(); const e = $("[data-erro-envio]", form); if (e) e.hidden = true; vai(0); });
  $(`[data-copiar]`, form).addEventListener("click", () => copia(cfg.mensagem(), "Resumo copiado"));
  vai(0, false);
  return { vai, get atual() { return atual; } };
}
const linhaResumo = (rot, val, etapa) => `<div><dt>${rot}</dt><dd>${esc(val)}</dd><button type="button" data-ir-etapa="${etapa}">Alterar</button></div>`;
const mostraErro = (form, nome, sim) => { const e = $(`[data-erro="${nome}"]`, form); if (e) e.classList.toggle("mostra", sim); };

/* ----- agendar ----- */
const fAg = $("#form-agendar");
const agEstado = { dia: null, hora: null, codigo: "" };
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const hojeOficina = () => { const a = agoraNaOficina(); return { d: new Date(a.ano, a.mes, a.dia), hora: a.hora }; };
const vagasDoDia = (d) => (d.getDay() === 0 ? OFICINA.vagas.domingo || [] : d.getDay() === 6 ? OFICINA.vagas.sabado : OFICINA.vagas.semana);
const dataISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const ocupadas = new Set(); // horários que já estão cheios (vêm do servidor, sem dados de ninguém)
async function carregaOcupadas() {
  if (!SERVIDOR) return;
  try {
    const r = await fetch("/api/vagas", { cache: "no-store" });
    if (!r.ok) return;
    const j = await r.json();
    ocupadas.clear(); (j.ocupadas || []).forEach((x) => ocupadas.add(x));
  } catch (e) { /* sem conexão: segue com todos os horários; o servidor confere na hora de enviar */ }
}
const mesmoDia = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
function vagasLivres(d) {
  const h = hojeOficina();
  return vagasDoDia(d).filter((v) => (!mesmoDia(d, h.d) || +v.slice(0, 2) + +v.slice(3) / 60 > h.hora + 1) && !ocupadas.has(dataISO(d) + " " + v));
}
let calMes = null;
function desenhaCalendario() {
  const h = hojeOficina(), lim = new Date(h.d); lim.setDate(lim.getDate() + 60);
  if (!calMes) calMes = new Date(h.d.getFullYear(), h.d.getMonth(), 1);
  const ini = new Date(calMes), primeiroDia = ini.getDay(), diasNoMes = new Date(ini.getFullYear(), ini.getMonth() + 1, 0).getDate();
  let cel = ["D", "S", "T", "Q", "Q", "S", "S"].map((d, i) => `<span class="dsem" aria-hidden="true" title="${DIAS[i]}">${d}</span>`).join("");
  for (let i = 0; i < primeiroDia; i++) cel += "<span></span>";
  for (let n = 1; n <= diasNoMes; n++) {
    const d = new Date(ini.getFullYear(), ini.getMonth(), n);
    const off = d < h.d || d > lim || !vagasLivres(d).length;
    const rot = `${DIAS[d.getDay()]}, ${n} de ${MESES[d.getMonth()]}${off ? ", indisponível" : ""}`;
    cel += `<button type="button" data-dia="${d.getTime()}" aria-label="${rot}" aria-pressed="${mesmoDia(d, agEstado.dia)}" class="${mesmoDia(d, h.d) ? "hoje" : ""}" ${off ? "disabled" : ""}>${n}</button>`;
  }
  const podeVoltar = calMes > new Date(h.d.getFullYear(), h.d.getMonth(), 1);
  const podeIr = new Date(calMes.getFullYear(), calMes.getMonth() + 1, 1) <= lim;
  $("#calendario").innerHTML = `<div class="cal-topo"><button type="button" data-mes="-1" aria-label="Mês anterior" ${podeVoltar ? "" : "disabled"}>${ic("esq")}</button><strong aria-live="polite">${MESES[calMes.getMonth()]} de ${calMes.getFullYear()}</strong><button type="button" data-mes="1" aria-label="Próximo mês" ${podeIr ? "" : "disabled"}>${ic("seta")}</button></div><div class="cal-grade">${cel}</div>`;
}
$("#calendario").addEventListener("click", (e) => {
  const m = e.target.closest("[data-mes]"), d = e.target.closest("[data-dia]");
  if (m) { calMes = new Date(calMes.getFullYear(), calMes.getMonth() + +m.dataset.mes, 1); desenhaCalendario(); $(`[data-mes="${m.dataset.mes}"]`, $("#calendario"))?.focus(); }
  if (d) { agEstado.dia = new Date(+d.dataset.dia); agEstado.hora = null; desenhaCalendario(); mostraErro(fAg, "dia", false); $(`[data-dia="${d.dataset.dia}"]`).focus(); }
});
const dataLonga = (d) => `${DIAS[d.getDay()]}, ${d.getDate()} de ${MESES[d.getMonth()]}`;
function desenhaHorarios() {
  const d = agEstado.dia; if (!d) return;
  $("#dia-escolhido").textContent = "Dia escolhido: " + dataLonga(d) + ".";
  const livres = vagasLivres(d), todas = vagasDoDia(d);
  const grupo = (titulo, lista) => lista.length ? `<div class="grupo-horas"><h4>${titulo}</h4><div class="horarios">${lista.map((v) => `<button type="button" data-hora="${v}" aria-pressed="${agEstado.hora === v}" ${livres.includes(v) ? "" : "disabled"}>${horaCurta(v)}</button>`).join("")}</div></div>` : "";
  $("#horarios").innerHTML = grupo("Manhã", todas.filter((v) => +v.slice(0, 2) < 12)) + grupo("Tarde", todas.filter((v) => +v.slice(0, 2) >= 12));
}
$("#horarios").addEventListener("click", (e) => {
  const b = e.target.closest("[data-hora]"); if (!b) return;
  agEstado.hora = b.dataset.hora; desenhaHorarios(); mostraErro(fAg, "hora", false); $(`[data-hora="${b.dataset.hora}"]`).focus();
});
const agDados = () => ({
  serv: marcados(fAg, "ag-serv").map(nomeServ),
  carro: [$("#ag-marca").value, $("#ag-modelo").value.trim(), $("#ag-versao").value.trim(), $("#ag-ano").value].filter(Boolean).join(" "),
  obs: $("#ag-obs").value.trim(), retorno: marcados(fAg, "ag-retorno")[0] || "Mensagem no WhatsApp"
});
const assistAg = criaAssistente(fAg, {
  valida(et) {
    if (et === "servico") { const ok = marcados(fAg, "ag-serv").length > 0; mostraErro(fAg, "servico", !ok); return ok; }
    if (et === "carro") { const r = ["#ag-marca", "#ag-modelo", "#ag-ano"].map((s) => campoObrigatorio($(s))); if (r[2] && !anoValido($("#ag-ano").value.trim())) { r[2] = false; $("#ag-ano").closest(".campo").classList.add("erro"); } const p = r.indexOf(false); if (p >= 0) $(["#ag-marca", "#ag-modelo", "#ag-ano"][p]).focus(); return p < 0; }
    if (et === "dia") { mostraErro(fAg, "dia", !agEstado.dia); return !!agEstado.dia; }
    if (et === "hora") { mostraErro(fAg, "hora", !agEstado.hora); return !!agEstado.hora; }
    return true;
  },
  aoEntrar(et) { if (et === "dia") { desenhaCalendario(); carregaOcupadas().then(desenhaCalendario); } if (et === "hora") desenhaHorarios(); if (et === "revisar") agEstado.codigo = "AG-" + String(agEstado.dia.getDate()).padStart(2, "0") + String(agEstado.dia.getMonth() + 1).padStart(2, "0") + "-" + agEstado.hora.replace(":", ""); },
  resumo() {
    const d = agDados();
    $("#resumo-agendar").innerHTML = linhaResumo("Serviço", d.serv.join(", "), "servico") + linhaResumo("Carro", d.carro, "carro") +
      linhaResumo("Dia", dataLonga(agEstado.dia), "dia") + linhaResumo("Horário", horaCurta(agEstado.hora), "hora") +
      linhaResumo("Observações", d.obs || "Nenhuma", "obs") + linhaResumo("Retorno", d.retorno, "obs");
  },
  mensagem() {
    const d = agDados();
    return [`Olá! Vim pelo site da oficina e quero agendar um horário.`, ``, `Serviço: ${d.serv.join(", ")}`, `Carro: ${d.carro}`, `Dia preferido: ${agEstado.dia ? dataLonga(agEstado.dia) : ""}`, `Horário preferido: ${agEstado.hora ? horaCurta(agEstado.hora) : ""}`, d.obs ? `Observações: ${d.obs}` : "", `Prefiro retorno por: ${d.retorno}`, ``, `Código do pedido: ${agEstado.codigo}`].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n");
  },
  codigoAtual: () => agEstado.codigo, reabrir: "#ag-reabrir", codigoEl: "#codigo-agendar", pref: "ag",
  dadosServidor() { const d = agDados(); return { tipo: "agendamento", servicos: d.serv, carro: d.carro, descricao: d.obs, retorno: d.retorno, dia: dataISO(agEstado.dia), hora: agEstado.hora }; },
  recebeCodigo(c) { agEstado.codigo = c; },
  aoOcupado() {
    carregaOcupadas().then(() => {
      agEstado.hora = null;
      assistAg.vai($$(".etapa-assist", fAg).findIndex((x) => x.dataset.etapa === "hora"));
      aviso("Esse horário acabou de ser ocupado. Escolha outro.");
    });
  },
  limpa() { agEstado.dia = agEstado.hora = null; calMes = null; }
});

/* ----- orçamento ----- */
/* Pré-diagnóstico: regras simples (palavras do texto + sinais marcados + quando acontece).
   Não é diagnóstico de verdade: só sugere possíveis causas para o cliente acrescentar ao pedido. */
const DETALHES = {
  quando: [["frear", "Ao frear"], ["buraco", "Em buracos ou lombadas"], ["curva", "Nas curvas"], ["ligar", "Ao ligar o carro"], ["frio", "Com o motor frio"], ["parado", "Parado, em marcha lenta"], ["acelerar", "Ao acelerar"], ["velocidade", "Em velocidade"], ["subida", "Nas subidas"], ["arligado", "Com o ar ligado"], ["sempre", "O tempo todo"]],
  onde: [["frente", "Na frente"], ["traseira", "Atrás"], ["motor", "No motor"], ["painel", "No painel"], ["embaixo", "Embaixo do carro"], ["naosei", "Não sei dizer"]],
  desde: [["hoje", "Começou hoje"], ["dias", "Há alguns dias"], ["semanas", "Há semanas"], ["meses", "Há meses"]]
};
const CAUSAS = [
  { id: "pastilha", nome: "Pastilhas de freio gastas", serv: "freios", sint: ["Freio estranho", "Barulho"], ctx: ["frear"],
    termos: ["chiad", "rangid", "rangendo", "apito", "assobi", "ferro com ferro", "barulho ao frear", "barulho quando freio", "freio fazendo barulho", "freio barulh", "pastilha"],
    texto: "Chiado ou rangido ao frear costuma ser pastilha no fim ou sujeira entre a pastilha e o disco." },
  { id: "disco", nome: "Disco de freio empenado", serv: "freios", sint: ["Freio estranho", "Volante tremendo ou puxando"], ctx: ["frear"],
    termos: ["trem ao frear", "treme ao frear", "treme quando freio", "tremendo ao frear", "vibra ao frear", "pedal trem", "pedal pulsa", "disco"],
    texto: "Volante ou pedal tremendo só na freada é um sinal comum de disco empenado." },
  { id: "fluido", nome: "Fluido de freio velho ou ar no sistema", serv: "freios", sint: ["Freio estranho"], ctx: ["frear"], alerta: true,
    termos: ["pedal mole", "freio mole", "pedal do freio mole", "pedal ta mole", "pedal esta mole", "vai ao fundo", "pedal baixo", "esponj", "pedal vai ao fundo", "pedal afunda", "freio fraco", "freio nao segura", "demora pra parar", "demora para parar", "fluido"],
    texto: "Pedal mole ou baixo pode ser fluido velho, ar no sistema ou vazamento." },
  { id: "bucha", nome: "Buchas, bieletas ou pivôs gastos", serv: "suspensao", sint: ["Barulho"], ctx: ["buraco", "curva", "frente"],
    termos: ["estalo", "estala", "estalando", "toc", "batida", "batendo", "barulho em buraco", "barulho no buraco", "buraco", "lombada", "quebra-mola", "quebra mola", "bieleta", "bucha", "pivo", "barulho na suspensao", "barulho na roda"],
    texto: "Estalos ou batidas em buraco e lombada costumam vir de bucha, bieleta ou pivô." },
  { id: "amortecedor", nome: "Amortecedores fracos", serv: "suspensao", sint: ["Barulho"], ctx: ["buraco", "curva"],
    termos: ["balanc", "quica", "quicando", "pula muito", "carro pula", "instavel", "amortecedor", "inclina na curva", "joga na curva", "mole na curva"],
    texto: "Carro balançando demais ou quicando depois do buraco aponta para amortecedor fraco." },
  { id: "alinhamento", nome: "Alinhamento ou terminal de direção", serv: "suspensao", sint: ["Volante tremendo ou puxando"], ctx: ["velocidade"],
    termos: ["puxando", "puxa pra", "puxa para", "puxa pro", "volante torto", "pneu gast", "pneu comendo", "desgaste irregular", "comendo pneu", "direcao dura", "folga no volante", "terminal"],
    texto: "Carro puxando para um lado ou pneu gastando torto pede conferência de alinhamento e da direção." },
  { id: "balanceamento", nome: "Rodas desbalanceadas", serv: "suspensao", sint: ["Volante tremendo ou puxando"], ctx: ["velocidade"],
    termos: ["volante trem", "treme em velocidade", "trepida na estrada", "vibra na estrada", "acima de 80", "acima de 90", "acima de 100", "balance"],
    texto: "Volante tremendo em velocidade, e não na freada, costuma ser balanceamento das rodas." },
  { id: "ignicao", nome: "Velas, cabos ou bobina", serv: "motor", sint: ["Motor falhando", "Luz acesa no painel"], ctx: ["parado", "acelerar", "frio"],
    termos: ["falh", "engasg", "trepid", "tremendo parado", "treme parado", "marcha lenta", "perde forca", "perdendo forca", "sem forca", "fraco na subida", "vela", "bobina", "tossindo", "pipoc"],
    texto: "Motor falhando ou tremendo parado é muito comum com vela, cabo ou bobina com defeito." },
  { id: "injecao", nome: "Sensor da injeção eletrônica", serv: "motor", sint: ["Luz acesa no painel", "Motor falhando"], ctx: ["painel"],
    termos: ["luz da injecao", "luz do motor", "luz amarela", "injecao", "sensor", "gastando muito", "consumo alto", "consumindo muito", "bebendo muito", "beberrao", "cheiro de combustivel"],
    texto: "Luz da injeção acesa e consumo alto costumam ter um código de falha que o scanner lê." },
  { id: "bicos", nome: "Bicos injetores sujos ou combustível ruim", serv: "motor", sint: ["Motor falhando", "Difícil de ligar"], ctx: ["acelerar", "frio"],
    termos: ["falha ao acelerar", "engasga ao acelerar", "gasolina ruim", "combustivel ruim", "abasteci", "depois que abasteci", "demora a pegar frio", "bico", "etanol", "alcool"],
    texto: "Falha ao acelerar ou depois de abastecer pode ser bico sujo ou combustível de má qualidade." },
  { id: "bateria", nome: "Bateria fraca", serv: "eletrica", sint: ["Difícil de ligar"], ctx: ["ligar", "frio"],
    termos: ["bateria", "nao pega", "nao liga", "nao quer ligar", "demora pra pegar", "demora para pegar", "demora pra ligar", "demora para ligar", "descarreg", "arriou", "chupeta", "partida fraca"],
    texto: "Partida fraca ou carro que não pega, principalmente de manhã, costuma ser bateria." },
  { id: "alternador", nome: "Alternador ou regulador de carga", serv: "eletrica", sint: ["Luz acesa no painel", "Difícil de ligar"], ctx: ["painel"],
    termos: ["luz da bateria", "descarrega andando", "farol fraco", "luz fraca", "luzes piscando", "pisca fraco", "alternador", "bateria nova e descarrega"],
    texto: "Luz da bateria acesa com o carro ligado ou bateria nova descarregando aponta para o alternador." },
  { id: "arranque", nome: "Motor de arranque", serv: "eletrica", sint: ["Difícil de ligar"], ctx: ["ligar"],
    termos: ["clique", "tec tec", "tec-tec", "estalo ao ligar", "nao gira", "arranque", "motor de partida", "gira e nao pega"],
    texto: "Um clique ao virar a chave, sem o motor girar, costuma ser o motor de arranque ou a bateria." },
  { id: "correia", nome: "Correia dos acessórios", serv: "revisao", sint: ["Barulho"], ctx: ["ligar", "frio", "arligado"],
    termos: ["chiado ao ligar", "chia ao ligar", "chiado de manha", "chiado frio", "correia", "assobio no motor", "barulho no motor ao ligar"],
    texto: "Chiado agudo ao ligar o carro, que some depois, costuma ser correia gasta ou frouxa." },
  { id: "gasar", nome: "Falta de gás ou vazamento no ar", serv: "ar", sint: ["Ar não gela"], ctx: ["arligado"],
    termos: ["nao gela", "nao esta gelando", "ar quente", "gela pouco", "ar fraco", "ar nao funciona", "ar condicionado"],
    texto: "Ar que gela pouco ou só sopra quente costuma ter pouco gás, quase sempre por um vazamento." },
  { id: "filtroar", nome: "Filtro de cabine sujo", serv: "ar", sint: ["Ar não gela"], ctx: ["arligado"],
    termos: ["cheiro ruim no ar", "cheiro de mofo", "mofo", "ar fedendo", "fedor", "vento fraco", "sai pouco vento", "filtro de cabine", "chule"],
    texto: "Cheiro ruim ou vento fraco nas saídas costuma ser filtro de cabine sujo e falta de higienização." },
  { id: "compressor", nome: "Compressor do ar-condicionado", serv: "ar", sint: ["Barulho", "Ar não gela"], ctx: ["arligado"],
    termos: ["barulho ao ligar o ar", "barulho quando ligo o ar", "ar faz barulho", "compressor", "ar liga e desliga"],
    texto: "Barulho que aparece só com o ar ligado pode vir do compressor ou da embreagem dele." },
  { id: "embreagem", nome: "Disco de embreagem gasto", serv: "embreagem", sint: ["Cheiro de queimado"], ctx: ["subida", "acelerar"],
    termos: ["patin", "embreagem alta", "pedal alto", "giro sobe e nao anda", "rotacao sobe", "nao tem forca na subida", "cheiro de queimado", "queimado na subida", "embreagem"],
    texto: "Carro patinando, pedal alto ou cheiro de queimado na subida são sinais de embreagem no fim." },
  { id: "cambio", nome: "Câmbio, sincronizado ou cabo de marchas", serv: "embreagem", sint: ["Barulho"], ctx: ["acelerar"],
    termos: ["arranh", "marcha dura", "nao entra marcha", "marcha nao entra", "marcha escapa", "escapando marcha", "cambio", "pedal duro", "embreagem dura", "barulho no cambio"],
    texto: "Marcha arranhando ou difícil de engatar pode ser embreagem, cabo, sincronizado ou óleo do câmbio." },
  { id: "vazaoleo", nome: "Vazamento de óleo do motor", serv: "oleo", sint: ["Vazamento", "Luz acesa no painel"], ctx: ["embaixo", "motor"],
    termos: ["vazamento", "vazando", "mancha no chao", "pingando", "pinga", "oleo baixo", "luz do oleo", "fumaca azul", "cheiro de oleo queimado", "baixando oleo", "gotejando"],
    texto: "Mancha no chão ou óleo baixando entre as trocas indica vazamento ou consumo de óleo." },
  { id: "arrefecimento", nome: "Arrefecimento: radiador, mangueira ou bomba d'água", serv: "revisao", sint: ["Vazamento", "Luz acesa no painel"], ctx: ["motor"], alerta: true,
    termos: ["esquent", "superaquec", "temperatura alta", "ferveu", "fervendo", "ponteiro subindo", "temperatura subindo", "vapor", "fumaca branca", "agua do radiador", "radiador", "liquido de arrefecimento", "ventoinha", "perdendo agua"],
    texto: "Motor esquentando costuma ser falta de água no sistema, vazamento, válvula termostática ou ventoinha." },
  { id: "oleotroca", nome: "Troca de óleo vencida", serv: "oleo", sint: ["Luz acesa no painel"], ctx: [],
    termos: ["troca de oleo", "trocar oleo", "trocar o oleo", "oleo vencido", "oleo escuro", "oleo preto", "passou da troca"],
    texto: "Óleo escuro ou passado do prazo deve ser trocado com o filtro, na especificação do manual." },
  { id: "revisaogeral", nome: "Revisão geral antes de viajar", serv: "revisao", sint: [], ctx: [],
    termos: ["viajar", "viagem", "revisao", "comprei o carro", "carro usado", "check-up", "checkup"],
    texto: "Para viagem ou carro recém-comprado, uma revisão geral confere freios, suspensão, fluidos e elétrica." }
];
const ALERTA_TXT = {
  fluido: "Freio fraco ou pedal mole é risco: evite rodar e fale com a oficina antes.",
  arrefecimento: "Se o ponteiro da temperatura subir, pare em local seguro e desligue o motor para não fundir."
};
const fOr = $("#form-orcamento");
let orCodigo = "";
const orEstado = { detalhes: { quando: new Set(), onde: new Set(), desde: null }, escolhidas: [] };
Object.entries(DETALHES).forEach(([grupo, lista]) => {
  $(`[data-detalhe="${grupo}"]`).innerHTML = lista.map(([v, n]) => `<button type="button" class="pilula" data-v="${v}" aria-pressed="false">${n}</button>`).join("");
});
const rotuloDetalhe = (grupo, v) => (DETALHES[grupo].find((x) => x[0] === v) || [, v])[1];
fOr.addEventListener("click", (e) => {
  const b = e.target.closest("[data-detalhe] .pilula"); if (!b) return;
  const grupo = b.parentElement.dataset.detalhe, v = b.dataset.v;
  if (grupo === "desde") {
    orEstado.detalhes.desde = orEstado.detalhes.desde === v ? null : v;
    $$(".pilula", b.parentElement).forEach((x) => x.setAttribute("aria-pressed", x.dataset.v === orEstado.detalhes.desde));
  } else {
    const set = orEstado.detalhes[grupo];
    set.has(v) ? set.delete(v) : set.add(v);
    b.setAttribute("aria-pressed", set.has(v));
  }
  atualizaDiag();
});
const normaliza = (t) => " " + semAcento(t).replace(/[^a-z0-9 -]+/g, " ").replace(/\s+/g, " ") + " ";
function avaliaCausas() {
  const original = $("#or-desc").value.normalize("NFC");
  const texto = normaliza(original), sint = marcados(fOr, "or-sintoma");
  const plano = " " + semAcento(original).replace(/[^a-z0-9 -]/g, " ") + " ";
  // devolve o trecho como o cliente escreveu (com acento), a partir do começo da palavra até o fim dela
  const trecho = (t) => {
    const i = plano.indexOf(" " + semAcento(t)); if (i < 0) return t;
    let f = i + 1 + t.length; while (f < plano.length && /[a-z0-9]/.test(plano[f])) f++;
    return original.slice(i, f - 1).trim() || t;
  };
  const ctx = new Set([...orEstado.detalhes.quando, ...orEstado.detalhes.onde]);
  return CAUSAS.map((c) => {
    const achou = c.termos.filter((t) => texto.includes(" " + semAcento(t)));
    const sinais = c.sint.filter((s) => sint.includes(s));
    const momento = c.ctx.filter((x) => ctx.has(x));
    const forte = achou.length > 0 || sinais.length > 0;
    const pontos = forte ? achou.length * 3 + sinais.length * 2 + momento.length : 0;
    const porque = [...[...new Set(achou.slice(0, 2).map(trecho))].map((t) => `"${t}"`), ...sinais, ...momento.map((m) => rotuloDetalhe(orEstado.detalhes.quando.has(m) ? "quando" : "onde", m).toLowerCase())];
    return { c, pontos, porque };
  }).filter((x) => x.pontos > 0).sort((a, b) => b.pontos - a.pontos).slice(0, 4);
}
function atualizaDiag() {
  const res = avaliaCausas();
  const max = res.length ? res[0].pontos : 1;
  const lista = $("#diag-lista");
  const temAlgo = $("#or-desc").value.trim() || marcados(fOr, "or-sintoma").length;
  if (!res.length) {
    lista.innerHTML = `<div class="diag-vazio">${temAlgo ? "Ainda não reconhecemos uma causa provável. Conte mais detalhes, como quando acontece e de onde vem o barulho, ou deixe só a sua descrição: o mecânico avalia." : "Escreva o que o carro está fazendo ou marque um sinal acima. As possíveis causas aparecem aqui."}</div>`;
  } else {
    lista.innerHTML = res.map(({ c, pontos, porque }) => {
      const nivel = pontos >= max * 0.75 ? 3 : pontos >= max * 0.4 ? 2 : 1;
      const rot = ["", "Combina pouco", "Combina", "Combina bem"][nivel] + " com o que você contou";
      const marcada = orEstado.escolhidas.includes(c.id);
      return `<div class="diag-item" data-causa="${c.id}">
        <h5>${c.nome}<span class="tag">${servPorSlug(c.serv).nome}</span></h5>
        <p>${c.texto}</p>
        <div class="medidor" role="img" aria-label="${rot}" title="${rot}">${[1, 2, 3].map((n) => `<i class="${n <= nivel ? "on" : ""}"></i>`).join("")}</div>
        <span class="combina">Por causa de: ${esc(porque.join(", "))}</span>
        <button type="button" aria-pressed="${marcada}" data-acrescenta="${c.id}">${ic(marcada ? "check" : "lista", "ic-p")}${marcada ? "Acrescentado" : "Acrescentar ao pedido"}</button>
      </div>`;
    }).join("");
  }
  const alertas = res.filter((x) => x.c.alerta).map((x) => ALERTA_TXT[x.c.id]);
  const al = $("#diag-alerta"); al.hidden = !alertas.length;
  al.innerHTML = alertas.length ? ic("alerta") + `<span>${alertas.join(" ")}</span>` : "";
  desenhaEscolhidas();
}
function desenhaEscolhidas() {
  const box = $("#diag-escolhidas"); box.hidden = !orEstado.escolhidas.length;
  $("#diag-chips").innerHTML = orEstado.escolhidas.map((id) => `<button type="button" class="pilula" data-tira="${id}" aria-label="Tirar ${esc(CAUSAS.find((c) => c.id === id).nome)} do pedido">${CAUSAS.find((c) => c.id === id).nome}${ic("x")}</button>`).join("");
}
$("#diag").addEventListener("click", (e) => {
  const a = e.target.closest("[data-acrescenta]"), t = e.target.closest("[data-tira]");
  const id = a ? a.dataset.acrescenta : t ? t.dataset.tira : null; if (!id) return;
  const i = orEstado.escolhidas.indexOf(id);
  if (i >= 0) orEstado.escolhidas.splice(i, 1); else { orEstado.escolhidas.push(id); mostraErro(fOr, "problema", false); aviso("Acrescentado ao seu pedido"); }
  atualizaDiag();
  const volta = $(`[data-acrescenta="${id}"]`) || $("#or-desc"); if (a) volta.focus();
});
let diagTimer;
$("#or-desc").addEventListener("input", () => { clearTimeout(diagTimer); diagTimer = setTimeout(atualizaDiag, 220); });
$("[data-sintomas]").addEventListener("change", atualizaDiag);
const listaDetalhes = () => {
  const d = orEstado.detalhes, partes = [];
  if (d.quando.size) partes.push("Quando: " + [...d.quando].map((v) => rotuloDetalhe("quando", v).toLowerCase()).join(", "));
  if (d.onde.size) partes.push("Onde: " + [...d.onde].map((v) => rotuloDetalhe("onde", v).toLowerCase()).join(", "));
  if (d.desde) partes.push("Desde: " + rotuloDetalhe("desde", d.desde).toLowerCase());
  return partes;
};
const orDados = () => ({
  carro: [$("#or-marca").value, $("#or-modelo").value.trim(), $("#or-ano").value].filter(Boolean).join(" "),
  km: $("#or-km").value.trim(), serv: marcados(fOr, "or-serv").map(nomeServ)[0] || "",
  sint: marcados(fOr, "or-sintoma"), desc: $("#or-desc").value.trim(), retorno: marcados(fOr, "or-retorno")[0] || "Mensagem no WhatsApp",
  detalhes: listaDetalhes(), causas: orEstado.escolhidas.map((id) => CAUSAS.find((c) => c.id === id).nome)
});
criaAssistente(fOr, {
  valida(et) {
    if (et === "carro") { const r = ["#or-marca", "#or-modelo", "#or-ano"].map((s) => campoObrigatorio($(s))); if (r[2] && !anoValido($("#or-ano").value.trim())) { r[2] = false; $("#or-ano").closest(".campo").classList.add("erro"); } const p = r.indexOf(false); if (p >= 0) $(["#or-marca", "#or-modelo", "#or-ano"][p]).focus(); return p < 0; }
    if (et === "problema") { const d = orDados(); const ok = d.sint.length > 0 || d.desc.length > 0 || d.causas.length > 0; mostraErro(fOr, "problema", !ok); $("#or-desc").closest(".campo").classList.toggle("erro", !ok); if (!ok) $("#or-desc").focus(); return ok; }
    return true;
  },
  aoEntrar(et) { if (et === "problema") atualizaDiag(); if (et === "revisar") orCodigo = codigo("OR"); },
  resumo() {
    const d = orDados();
    $("#resumo-orcamento").innerHTML = linhaResumo("Carro", d.carro + (d.km ? ` · ${d.km} km` : ""), "carro") +
      linhaResumo("Descrição", d.desc || "Sem descrição", "problema") + linhaResumo("O que notou", d.sint.join(", ") || "Nada marcado", "problema") +
      (d.detalhes.length ? linhaResumo("Detalhes", d.detalhes.join(" · "), "problema") : "") +
      linhaResumo("Possíveis causas", d.causas.join(", ") || "Nenhuma acrescentada", "problema") +
      linhaResumo("Serviço", d.serv || "Não informado", "problema") + linhaResumo("Retorno", d.retorno, "problema");
  },
  mensagem() {
    const d = orDados();
    return [`Olá! Vim pelo site da oficina e queria um orçamento.`, ``, `Carro: ${d.carro}${d.km ? ` (${d.km} km)` : ""}`,
      d.desc ? `O que está acontecendo: ${d.desc}` : "", d.sint.length ? `O que notei: ${d.sint.join(", ")}` : "",
      ...d.detalhes, d.causas.length ? `Possíveis causas que quero que vocês confiram (sugestão do site): ${d.causas.join("; ")}` : "",
      d.serv ? `Serviço: ${d.serv}` : "", `Prefiro retorno por: ${d.retorno}`, ``, `Código do pedido: ${orCodigo}`].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n");
  },
  codigoAtual: () => orCodigo, reabrir: "#or-reabrir", codigoEl: "#codigo-orcamento", pref: "or",
  dadosServidor() { const d = orDados(); return { tipo: "orcamento", servicos: d.serv ? [d.serv] : [], carro: d.carro, km: d.km, descricao: d.desc, sinais: d.sint, detalhes: d.detalhes, causas: d.causas, retorno: d.retorno }; },
  recebeCodigo(c) { orCodigo = c; },
  limpa() {
    orEstado.detalhes.quando.clear(); orEstado.detalhes.onde.clear(); orEstado.detalhes.desde = null; orEstado.escolhidas = [];
    $$("[data-detalhe] .pilula", fOr).forEach((x) => x.setAttribute("aria-pressed", "false")); atualizaDiag();
  }
});
$("#or-desc").addEventListener("input", () => { if ($("#or-desc").value.trim()) { mostraErro(fOr, "problema", false); $("#or-desc").closest(".campo").classList.remove("erro"); } });
$("[data-sintomas]").addEventListener("change", () => mostraErro(fOr, "problema", false));
atualizaDiag();
$$('input[name="ag-serv"]').forEach((i) => i.addEventListener("change", () => mostraErro(fAg, "servico", false)));

/* pré-seleção de serviço vinda de outra página ("Agendar este serviço") */
document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-preseleciona]"); if (!a) return;
  fAg.reset(); agEstado.dia = agEstado.hora = null; calMes = null;
  const inp = $(`input[name="ag-serv"][value="${a.dataset.preseleciona}"]`, fAg); if (inp) inp.checked = true;
  assistAg.vai(0, false);
});

/* pré-seleção de serviço no orçamento (botão "Orçamento" de um serviço) */
document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-orc-serv]"); if (!a) return;
  const inp = $(`input[name="or-serv"][value="${a.dataset.orcServ}"]`, fOr); if (inp) inp.checked = true;
});

/* copiar endereço */
document.addEventListener("click", (e) => { if (e.target.closest('[data-copiar="endereco"]')) copia(enderecoCompleto, "Endereço copiado"); });

/* =========================================================================
   Menu, cabeçalho e elementos flutuantes
   ========================================================================= */
const topo = $("#topo"), corpo = document.body;
function fechaSubs(exceto) { $$(".tem-sub").forEach((li) => { if (li !== exceto) { li.classList.remove("aberto"); $(".abre-sub", li).setAttribute("aria-expanded", "false"); } }); }
$$(".abre-sub").forEach((b) => b.addEventListener("click", (e) => {
  e.stopPropagation(); const li = b.parentElement, abre = !li.classList.contains("aberto");
  fechaSubs(li); li.classList.toggle("aberto", abre); b.setAttribute("aria-expanded", abre);
}));
const telaGrande = matchMedia("(min-width: 1041px)");
$$(".tem-sub").forEach((li) => {
  let t; li.addEventListener("mouseenter", () => { if (!telaGrande.matches) return; clearTimeout(t); fechaSubs(li); li.classList.add("aberto"); $(".abre-sub", li).setAttribute("aria-expanded", "true"); });
  li.addEventListener("mouseleave", () => { if (!telaGrande.matches) return; t = setTimeout(() => { li.classList.remove("aberto"); $(".abre-sub", li).setAttribute("aria-expanded", "false"); }, 180); });
});
document.addEventListener("click", (e) => { if (!e.target.closest(".tem-sub")) fechaSubs(); if (!e.target.closest("#zap-flutua")) fechaZap(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { fechaSubs(); fechaMenu(); fechaZap(); } });
const btnMenu = $("#btn-menu");
function fechaMenu() { corpo.classList.remove("menu-aberto"); btnMenu.setAttribute("aria-expanded", "false"); btnMenu.setAttribute("aria-label", "Abrir menu"); }
btnMenu.addEventListener("click", () => { const abre = !corpo.classList.contains("menu-aberto"); corpo.classList.toggle("menu-aberto", abre); btnMenu.setAttribute("aria-expanded", abre); btnMenu.setAttribute("aria-label", abre ? "Fechar menu" : "Abrir menu"); });
$("#menu-fundo").addEventListener("click", fechaMenu);

const zap = $("#zap-flutua"), zapBotao = $("#zap-botao");
function fechaZap() { zap.classList.remove("aberto"); zapBotao.setAttribute("aria-expanded", "false"); }
zapBotao.addEventListener("click", () => { const abre = !zap.classList.contains("aberto"); zap.classList.toggle("aberto", abre); zapBotao.setAttribute("aria-expanded", abre); });
$$("#zap-painel a").forEach((a) => a.addEventListener("click", fechaZap));
const voltaTopo = $("#topo-volta");
voltaTopo.addEventListener("click", () => scrollTo({ top: 0, behavior: reduzMovimento ? "auto" : "smooth" }));

let pendente = false;
function aoRolar() {
  const y = scrollY;
  topo.classList.toggle("rolou", y > 40);
  voltaTopo.classList.toggle("mostra", y > 700);
  if (!reduzMovimento && paginaAtual === "inicio" && y < innerHeight * 1.2) $("#hero-foto").style.transform = `translate3d(0, ${y * 0.22}px, 0)`;
  pendente = false;
}
addEventListener("scroll", () => { if (!pendente) { pendente = true; requestAnimationFrame(aoRolar); } }, { passive: true });

/* =========================================================================
   Rotas (cada página tem o seu endereço com #)
   ========================================================================= */
const TITULO_BASE = "Borracharia e Oficina Móvel do GG";
const ROTAS = {
  inicio: ["inicio", "", "Site de oficina mecânica com orçamento e agendamento pelo WhatsApp."],
  sobre: ["sobre", "A oficina", "Conheça a oficina."],
  especialidades: ["especialidades", "Especialidades", "Diagnóstico com scanner, manutenção preventiva e atendimento pelo WhatsApp."],
  atendimento: ["atendimento", "Como atendemos", "Do primeiro contato à entrega do carro: as etapas do atendimento da oficina."],
  equipe: ["equipe", "Equipe", "Quem cuida do seu carro na oficina."],
  servicos: ["servicos", "Serviços", "Revisão, óleo, freios, suspensão, motor e injeção, elétrica, ar-condicionado, embreagem e câmbio."],
  pacotes: ["pacotes", "Pacotes de manutenção", "Check-up pré-viagem, revisão básica e revisão completa, com preço sob orçamento."],
  agendar: ["agendar", "Agendar horário", "Escolha serviço, carro, dia e horário e mande o pedido pelo WhatsApp."],
  orcamento: ["orcamento", "Pedir orçamento", "Conte o que o carro está fazendo e receba o orçamento pelo WhatsApp."],
  galeria: ["galeria", "Galeria", "Fotos da estrutura, dos equipamentos e dos serviços."],
  avaliacoes: ["avaliacoes", "Avaliações", "O que os clientes dizem da oficina."],
  dicas: ["dicas", "Dicas de manutenção", "Dicas para cuidar do carro e saber a hora de ir à oficina."],
  duvidas: ["duvidas", "Dúvidas", "Perguntas frequentes sobre atendimento, orçamento, serviços e localização."],
  contato: ["contato", "Contato e localização", "Endereço, WhatsApp e horário de atendimento."],
  privacidade: ["privacidade", "Política de privacidade", "Como o site trata os seus dados."],
  termos: ["termos", "Termos de uso", "Termos de uso do site."],
  cookies: ["cookies", "Preferências de cookies", "O site não usa cookies."]
};
const APELIDOS = { "": "inicio", "a-oficina": "sobre", agende: "agendar", localizacao: "contato", "nao-encontrada": "404" };
let paginaAtual = "", ancoraDepois = null;
const metaDesc = $('meta[name="description"]');
function rota() {
  let h = decodeURIComponent(location.hash.slice(1));
  // âncora dentro da página atual (ex.: "destaques"): só rola até ela
  const ancora = h && !ROTAS[h] && !APELIDOS[h] && !/^(servico|dica|pacote)-/.test(h) ? document.getElementById(h) : null;
  if (ancora) {
    const pg = ancora.closest(".pagina");
    if (!pg || pg.classList.contains("ativa")) { ancora.scrollIntoView({ behavior: reduzMovimento ? "auto" : "smooth" }); return; }
    h = pg.dataset.pagina; ancoraDepois = ancora;
  }
  h = APELIDOS[h] ?? h;
  let pagina = "404", titulo = "Página não encontrada", desc = "", rolarPara = null, marcaRota = h;
  if (ROTAS[h]) [pagina, titulo, desc] = ROTAS[h];
  else if (h.startsWith("servico-") && servPorSlug(h.slice(8))) { const s = servPorSlug(h.slice(8)); pagina = "servico"; titulo = s.nome; desc = s.resumo; preencheServico(s); }
  else if (h.startsWith("dica-") && DICAS.find((d) => d.slug === h.slice(5))) { const d = DICAS.find((x) => x.slug === h.slice(5)); pagina = "dica"; titulo = d.titulo; desc = d.resumo; preencheDica(d); marcaRota = "dicas"; }
  else if (h.startsWith("pacote-") && PACOTES.find((p) => p.id === h.slice(7))) { [pagina, titulo, desc] = ROTAS.pacotes; rolarPara = `[data-pagina="pacotes"] [data-pacote="${h.slice(7)}"]`; marcaRota = "pacotes"; }
  paginaAtual = pagina;
  $$(".pagina").forEach((p) => p.classList.toggle("ativa", p.dataset.pagina === pagina));
  document.title = titulo ? `${titulo} · ${TITULO_BASE}` : TITULO_BASE;
  metaDesc.setAttribute("content", desc || ROTAS.inicio[2]);
  // menu: página atual
  $$(".menu a[data-rota]").forEach((a) => a.toggleAttribute("aria-current", a.dataset.rota === marcaRota) || a.removeAttribute("aria-current"));
  $$(".menu a[data-rota]").forEach((a) => { if (a.dataset.rota === marcaRota) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  $$(".tem-sub").forEach((li) => li.classList.toggle("atual", !!$("a[aria-current]", li)));
  fechaMenu(); fechaSubs(); fechaZap();
  $("#hero-foto").style.transform = "";
  if (ancoraDepois) { const a = ancoraDepois; ancoraDepois = null; setTimeout(() => a.scrollIntoView({ behavior: reduzMovimento ? "auto" : "smooth" }), 80); }
  else if (rolarPara) setTimeout(() => $(rolarPara)?.scrollIntoView({ behavior: reduzMovimento ? "auto" : "smooth", block: "center" }), 80);
  else scrollTo({ top: 0, behavior: "instant" });
  const ativa = $(".pagina.ativa");
  ligaFotos(ativa); observaRevela(ativa);
  aoRolar();
}
addEventListener("hashchange", rota);

/* pular para o conteúdo sem mudar a rota */
$(".pular").addEventListener("click", (e) => { e.preventDefault(); $("#conteudo").focus(); });

ligaLinks();
ligaFotos(document.querySelector(".hero"));
rota();
}
