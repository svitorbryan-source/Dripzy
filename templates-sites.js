/* Dripzy — 12 novos modelos + 20 sites completos e interativos */
(function(){
'use strict';

function esc(v){
  return String(v??'').replace(/[&<>"']/g,function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
  });
}
function safeColor(v,fallback){
  var s=String(v||'').trim();
  return /^#[0-9a-fA-F]{3,8}$/.test(s)?s:(fallback||'#7c3aed');
}
function safeImg(v,origin){
  var s=String(v||'').trim();
  if(!s)return '';
  if(/^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(s))return s;
  if(/^https?:\/\//i.test(s))return s;
  if(s.charAt(0)==='/')return (origin?origin:'')+s;
  return '';
}
function fmtBRL(n){
  return 'R$ '+Number(n||0).toFixed(2).replace('.',',');
}

/* 12 novos modelos — 3 por categoria (mantendo os 8 existentes em index.html = 20 no total) */
window.DRIPZY_EXTRA_TEMPLATES=[
  // Lojas (3 novos)
  {id:'roupa-urbana',name:'Loja de Roupa Urbana',category:'Lojas',desc:'Vitrine streetwear com coleções, tamanhos e sacola.',image:'/public/templates/roupa-urbana.jpg',accent:'#f97316',sections:['Capa urbana com coleção em destaque','Produtos com preço, tamanhos e botão Comprar','Sacola interativa com cálculo automático']},
  {id:'cosmeticos-glow',name:'Loja de Cosméticos Glow',category:'Lojas',desc:'Beleza e skincare em visual luminoso e delicado.',image:'/public/templates/cosmeticos-glow.jpg',accent:'#ec4899',sections:['Apresentação editorial da linha de cuidados','Produtos com benefícios, preços e sacola','Seção de rotina diária e contato rápido']},
  {id:'tenis-street',name:'Loja de Tênis Street',category:'Lojas',desc:'Sneakers limitados em grade visual marcante.',image:'/public/templates/tenis-street.jpg',accent:'#ef4444',sections:['Hero de lançamento com numeração rápida','Catálogo de pares exclusivos com preços','Sacola lateral com resumo do pedido']},
  // Portfólio (3 novos)
  {id:'portfolio-fotografo',name:'Portfólio Fotógrafo',category:'Portfólio',desc:'Galeria editorial de ensaios, projetos e contato.',image:'/public/templates/portfolio-fotografo.jpg',accent:'#f59e0b',sections:['Abertura visual com destaque do fotógrafo','Galeria de ensaios com visualização ampliada','Pacotes de sessão e formulário de contato']},
  {id:'portfolio-designer',name:'Portfólio Designer',category:'Portfólio',desc:'Estudos de caso, identidade visual e orçamento.',image:'/public/templates/portfolio-designer.jpg',accent:'#6366f1',sections:['Manifesto criativo e menu limpo','Projetos em cards com detalhes completos','Contato direto para novos projetos']},
  {id:'portfolio-barbeiro',name:'Portfólio Barbeiro',category:'Portfólio',desc:'Cortes modernos, tabela de preços e agendamento.',image:'/public/templates/portfolio-barbeiro.jpg',accent:'#d97706',sections:['Vitrine de cortes e estilo autoral','Tabela de serviços com valores claros','Agendamento rápido de horário']},
  // Landing Page (3 novos)
  {id:'landing-curso-online',name:'Landing Page Curso Online',category:'Landing Page',desc:'Página completa com módulos, bônus e inscrição.',image:'/public/templates/landing-curso-online.jpg',accent:'#8b5cf6',sections:['Chamada principal com vaga e destaque','Grade de módulos e conteúdo programático','Plano de acesso com inscrição interativa']},
  {id:'landing-app',name:'Landing Page App',category:'Landing Page',desc:'Apresentação moderna para aplicativos móveis.',image:'/public/templates/landing-app.jpg',accent:'#3b82f6',sections:['Capa com destaque do aplicativo','Recursos principais em blocos organizados','Modal rápido para baixar o app']},
  {id:'landing-produto',name:'Landing Page Produto',category:'Landing Page',desc:'Destaque de produto físico com ficha técnica.',image:'/public/templates/landing-produto.jpg',accent:'#0ea5e9',sections:['Hero focado no produto e diferenciais','Ficha técnica, galeria e avaliações','Compra rápida com resumo de pedido']},
  // Restaurante (3 novos)
  {id:'pizzaria-forno-alto',name:'Pizzaria Forno Alto',category:'Restaurante',desc:'Cardápio artesanal de forno a lenha com pedidos.',image:'/public/templates/pizzaria-forno-alto.jpg',accent:'#dc2626',sections:['Capa apetitosa com pizza artesanal','Cardápio com fotos, tamanhos e preços','Sacola de pedido com entrega ou retirada']},
  {id:'hamburgueria-smash',name:'Hamburgueria Smash',category:'Restaurante',desc:'Smash burgers crocantes, combos e pedido rápido.',image:'/public/templates/hamburgueria-smash.jpg',accent:'#ea580c',sections:['Destaque de burger com combo do dia','Cardápio completo de burgers e porções','Botão Pedir com carrinho ao vivo']},
  {id:'acai-da-praia',name:'Açaí da Praia',category:'Restaurante',desc:'Bowls gelados, frutas frescas e adicionais.',image:'/public/templates/acai-da-praia.jpg',accent:'#9333ea',sections:['Visual tropical com bowls coloridos','Sabores, tamanhos e frutas adicionais','Montagem rápida e envio de pedido']}
];

/* 20 sites completos — identidade, menu, itens, preços, textos e ações próprios */
window.DRIPZY_SITE_SPECS={
  'sole-studio':{
    mode:'light',layout:'product',kind:'store',
    brand:'Sole Studio',
    nav:['Lançamentos','Coleção','Guia','Sacola'],
    badge:'COLEÇÃO 2026',
    headline:'Passos leves para o ritmo da cidade',
    subtitle:'Calçados autorais com acabamento macio, design limpo e envio rápido para todo o Brasil.',
    cta:'Comprar agora',cta2:'Ver coleção',
    primary:'#1d4ed8',secondary:'#3b82f6',bg:'#f7f8fc',surface:'#ffffff',text:'#0f172a',muted:'#64748b',border:'#e2e8f0',
    fontDisplay:'"Space Grotesk",sans-serif',
    stats:[['48h','Envio médio'],['4,9','Avaliação'],['36–44','Numeração']],
    items:[
      {name:'Runner Cloud 01',desc:'Solado leve com malha respirável cinza.',price:389.9,tag:'Novo',img:'/public/templates/sole-studio.jpg'},
      {name:'Court Low Off-White',desc:'Couro sintético liso para o dia a dia.',price:349.9,tag:'Destaque',img:'/public/templates/extra-sneaker-2.jpg'},
      {name:'Trail Urbano Slate',desc:'Tração reforçada e palmilha anatômica.',price:429.9,tag:'Edição',img:'/public/templates/tenis-street.jpg'},
      {name:'Slip Minimal Areia',desc:'Calce rápido com elástico interno.',price:279.9,tag:'Essencial',img:'/public/templates/sole-studio.jpg'}
    ],
    storyTitle:'Feito para caminhar sem pressa',
    storyText:'Cada par da Sole Studio combina sola flexível, forro respirável e silhueta limpa que acompanha do trabalho ao fim de semana.',
    highlights:[['Materiais leves','Cabedal maleável que se adapta ao pé.'],['Troca fácil','Primeira troca sem custo em 30 dias.'],['Guia preciso','Tabela de medidas em centímetros.']],
    hours:'Seg a Sáb · 09h às 20h',address:'Av. Paulista, 1450 · São Paulo',contact:'@solestudio.br · (11) 99012-3456'
  },
  'nora-casa':{
    mode:'light',layout:'editorial',kind:'store',
    brand:'Nora Casa',
    nav:['Ambientes','Peças','Inspiração','Sacola'],
    badge:'CASA & DECORAÇÃO',
    headline:'Objetos calmos que abraçam a casa',
    subtitle:'Cerâmicas, luminárias e têxteis naturais escolhidos para trazer aconchego a cada cômodo.',
    cta:'Explorar peças',cta2:'Ver ambientes',
    primary:'#6d28d9',secondary:'#a78bfa',bg:'#faf7f4',surface:'#ffffff',text:'#23192d',muted:'#6e627a',border:'#ece4da',
    fontDisplay:'"Playfair Display",Georgia,serif',
    stats:[['100%','Feito à mão'],['4','Ambientes'],['12x','Sem juros']],
    items:[
      {name:'Vaso Cerâmica Areia',desc:'Acabamento fosco artesanal de 26 cm.',price:169.0,tag:'Artesanal',img:'/public/templates/nora-casa.jpg'},
      {name:'Luminária Linho Cru',desc:'Luz quente difusa para mesa lateral.',price:289.0,tag:'Novo',img:'/public/templates/extra-study-2.jpg'},
      {name:'Manta Algodão Trama',desc:'Tecido macio em tom off-white.',price:219.0,tag:'Destaque',img:'/public/templates/nora-casa.jpg'},
      {name:'Bandeja Travertino',desc:'Peça escultórica para aparador.',price:195.0,tag:'Limitada',img:'/public/templates/extra-design-2.jpg'}
    ],
    storyTitle:'Menos excesso, mais presença',
    storyText:'Nossas coleções nascem em pequenos ateliês brasileiros com texturas orgânicas, paleta quente e durabilidade real.',
    highlights:[['Embalagem segura','Proteção reforçada para cerâmicas.'],['Curadoria por cômodo','Sala, quarto, mesa e banho.'],['Atendimento humano','Ajuda na escolha da paleta.']],
    hours:'Ter a Sáb · 10h às 19h',address:'Rua dos Pinheiros, 820 · São Paulo',contact:'@noracasa.deco · (11) 98410-2211'
  },
  'roupa-urbana':{
    mode:'dark',layout:'immersive',kind:'store',
    brand:'Vértice Urbana',
    nav:['Coleção','Drops','Looks','Sacola'],
    badge:'DROP 04 · OUTONO',
    headline:'Streetwear pesado com corte preciso',
    subtitle:'Camisetas oversized, moletons 420g e calças cargo feitas para durar nas ruas.',
    cta:'Comprar agora',cta2:'Ver drop',
    primary:'#f97316',secondary:'#fb923c',bg:'#0d0d10',surface:'#17171d',text:'#f8fafc',muted:'#a1a1aa',border:'#272730',
    fontDisplay:'"Space Grotesk",sans-serif',
    stats:[['420g','Moletom'],['P–GG','Modelagem'],['Brasil','Entrega']],
    items:[
      {name:'Camiseta Boxy Grafite',desc:'Algodão 260g com gola alta estruturada.',price:139.9,tag:'Drop 04',img:'/public/templates/roupa-urbana.jpg'},
      {name:'Moletom Hoodie Asfalto',desc:'Felpa pesada, capuz duplo e bolso canguru.',price:269.9,tag:'Mais pedido',img:'/public/templates/extra-streetwear-2.jpg'},
      {name:'Calça Cargo Ripstop',desc:'Bolso utilitário e ajuste no tornozelo.',price:249.9,tag:'Novo',img:'/public/templates/extra-streetwear-3.jpg'},
      {name:'Jaqueta Corta-Vento',desc:'Tecido repelente à água com zíper fosco.',price:299.9,tag:'Limitado',img:'/public/templates/roupa-urbana.jpg'}
    ],
    storyTitle:'Identidade de rua sem exagero',
    storyText:'Modelagens testadas no corpo real, costuras reforçadas e lotes numerados que saem rápido do cabide.',
    highlights:[['Tecido premium','Algodão encorpado que não deforma.'],['Troca garantida','30 dias para trocar tamanho.'],['Frete ágil','Código de rastreio em até 24h.']],
    hours:'Seg a Dom · 10h às 21h',address:'Galeria Augusta, Loja 18 · São Paulo',contact:'@vertice.urbana · (11) 97710-8833'
  },
  'cosmeticos-glow':{
    mode:'light',layout:'editorial',kind:'store',
    brand:'Glow Skincare',
    nav:['Produtos','Rotina','Ativos','Sacola'],
    badge:'BELEZA LIMPA',
    headline:'Pele luminosa em três passos simples',
    subtitle:'Fórmulas leves com vitamina C, ácido hialurônico e extratos botânicos para o brilho natural.',
    cta:'Comprar kit',cta2:'Ver rotina',
    primary:'#db2777',secondary:'#f472b6',bg:'#fff7fa',surface:'#ffffff',text:'#2e1021',muted:'#7c5368',border:'#f5dbe7',
    fontDisplay:'"Playfair Display",Georgia,serif',
    stats:[['100%','Vegano'],['3 passos','Rotina diária'],['Dermat.','Testado']],
    items:[
      {name:'Sérum Vitamina C 10%',desc:'Ilumina e uniformiza o tom logo na manhã.',price:119.9,tag:'Favorito',img:'/public/templates/cosmeticos-glow.jpg'},
      {name:'Gel de Limpeza Suave',desc:'Limpa sem repuxar com camomila.',price:69.9,tag:'Diário',img:'/public/templates/extra-beauty-2.jpg'},
      {name:'Hidratante Nuvem Glow',desc:'Textura gel-creme com ácido hialurônico.',price:98.0,tag:'Novo',img:'/public/templates/extra-beauty-3.jpg'},
      {name:'Kit Rotina Completa',desc:'Os 3 essenciais com necessaire inclusa.',price:249.0,tag:'Combo',img:'/public/templates/cosmeticos-glow.jpg'}
    ],
    storyTitle:'Cuidado real, sem complicar',
    storyText:'Desenvolvemos fórmulas gentis para o clima brasileiro: absorção rápida, toque seco e zero fragrância pesada.',
    highlights:[['Sem crueldade','Produção vegana certificada.'],['Toque seco','Perfeito antes da maquiagem.'],['Guia de uso','Ordem manhã e noite na caixa.']],
    hours:'Seg a Sex · 09h às 19h',address:'Rua Oscar Freire, 512 · São Paulo',contact:'@glowskincare.br · (11) 96320-4410'
  },
  'tenis-street':{
    mode:'dark',layout:'immersive',kind:'store',
    brand:'Kicks Street',
    nav:['Pares','Releases','Autenticidade','Sacola'],
    badge:'SNEAKER CULTURE',
    headline:'Os pares mais disputados em um só lugar',
    subtitle:'Curadoria de edições clássicas e lançamentos recentes prontos para envio imediato.',
    cta:'Comprar par',cta2:'Ver lançamentos',
    primary:'#ef4444',secondary:'#f97316',bg:'#0b0c10',surface:'#15171e',text:'#f9fafb',muted:'#9ca3af',border:'#262a35',
    fontDisplay:'"Space Grotesk",sans-serif',
    stats:[['100%','Verificado'],['24h','Postagem'],['35–45','Grade']],
    items:[
      {name:'Low Classic Vermelho',desc:'Cano baixo em couro com sola bicolor.',price:649.0,tag:'Hot',img:'/public/templates/tenis-street.jpg'},
      {name:'High Retro Cream',desc:'Visual anos 90 com acolchoamento extra.',price:799.0,tag:'Raro',img:'/public/templates/extra-sneaker-2.jpg'},
      {name:'Runner Silver 2000',desc:'Malha metálica respirável e leve.',price:589.0,tag:'Novo',img:'/public/templates/sole-studio.jpg'},
      {name:'Skate Suede Preto',desc:'Camurça reforçada para uso intenso.',price:469.0,tag:'Clássico',img:'/public/templates/tenis-street.jpg'}
    ],
    storyTitle:'Cada par conferido nos detalhes',
    storyText:'Nossa equipe inspeciona costura, caixa e etiqueta antes de embalar cada pedido com proteção dupla.',
    highlights:[['Selo de origem','Conferência ponto a ponto.'],['Caixa protegida','Envio em embalagem dupla.'],['Reserva rápida','Fale direto sobre numerações.']],
    hours:'Seg a Sáb · 11h às 20h',address:'Rua Teodoro Sampaio, 910 · São Paulo',contact:'@kicksstreet.sp · (11) 95580-7744'
  },
  'lume-design':{
    mode:'light',layout:'portfolio',kind:'portfolio',
    brand:'Lume Design',
    nav:['Projetos','Serviços','Sobre','Contato'],
    badge:'ESTÚDIO DE DESIGN',
    headline:'Marcas digitais claras, vivas e memoráveis',
    subtitle:'Identidade visual, interfaces web e sistemas de design feitos com cuidado tipográfico.',
    cta:'Falar sobre projeto',cta2:'Ver projetos',
    primary:'#4f46e5',secondary:'#818cf8',bg:'#f8f9fd',surface:'#ffffff',text:'#111827',muted:'#64748b',border:'#e5e7f0',
    fontDisplay:'"Plus Jakarta Sans",sans-serif',
    stats:[['42','Projetos'],['6 anos','Experiência'],['98%','Aprovação']],
    items:[
      {name:'App Nuvem Finance',desc:'Redesign completo da experiência mobile.',price:0,tag:'UI/UX',img:'/public/templates/lume-design.jpg'},
      {name:'Identidade Café Aurora',desc:'Logo, embalagens e direção fotográfica.',price:0,tag:'Branding',img:'/public/templates/brava-cafe.jpg'},
      {name:'Site Mesa Verde',desc:'Experiência web leve com cardápio digital.',price:0,tag:'Web',img:'/public/templates/mesa-verde.jpg'},
      {name:'Sistema Solar UI',desc:'Biblioteca com 120 componentes acessíveis.',price:0,tag:'Design System',img:'/public/templates/extra-design-2.jpg'}
    ],
    storyTitle:'Design que guia sem fazer barulho',
    storyText:'Trabalhamos em parceria próxima com equipes criativas para transformar ideias em interfaces simples e rápidas.',
    highlights:[['Pesquisa clara','Mapa visual antes da tela final.'],['Entrega organizada','Arquivos prontos para código.'],['Suporte próximo','Acompanhamento até publicar.']],
    hours:'Seg a Sex · 09h às 18h',address:'Estúdio Remoto · Curitiba / PR',contact:'ola@lumedesign.studio · @lumedesign'
  },
  'forma-galeria':{
    mode:'light',layout:'editorial',kind:'portfolio',
    brand:'Forma Galeria',
    nav:['Obras','Arquitetura','Agenda','Contato'],
    badge:'PORTFÓLIO VISUAL',
    headline:'Luz natural, linhas limpas e espaço real',
    subtitle:'Curadoria fotográfica de arquitetura contemporânea, interiores e exposições.',
    cta:'Agendar conversa',cta2:'Ver galeria',
    primary:'#be185d',secondary:'#ec4899',bg:'#fbfaf8',surface:'#ffffff',text:'#1c1917',muted:'#78716c',border:'#e7e5e4',
    fontDisplay:'"Playfair Display",Georgia,serif',
    stats:[['28','Publicações'],['14','Cidades'],['4K','Acervo']],
    items:[
      {name:'Casa Horizonte',desc:'Residência em concreto e vidro natural.',price:0,tag:'Arquitetura',img:'/public/templates/forma-galeria.jpg'},
      {name:'Apartamento Brisa',desc:'Interiores claros em madeira e linho.',price:0,tag:'Interiores',img:'/public/templates/nora-casa.jpg'},
      {name:'Estúdio Luz Norte',desc:'Galeria minimalista para exposições.',price:0,tag:'Editorial',img:'/public/templates/extra-photo-2.jpg'},
      {name:'Pavilhão Jardim',desc:'Integração entre pedra e vegetação.',price:0,tag:'Paisagismo',img:'/public/templates/mesa-verde.jpg'}
    ],
    storyTitle:'Cada ângulo conta uma história',
    storyText:'Registros feitos exclusivamente com luz natural para preservar a atmosfera original de cada obra.',
    highlights:[['Direção calma','Ensaios sem pressa no melhor horário.'],['Tratamento fiel','Cores naturais e textura limpa.'],['Entrega digital','Galeria pronta para imprensa.']],
    hours:'Atendimento com hora marcada',address:'Belo Horizonte · Disponível no Brasil',contact:'contato@formagaleria.art · @formagaleria'
  },
  'portfolio-fotografo':{
    mode:'dark',layout:'portfolio',kind:'portfolio',
    brand:'Rafael Luz Foto',
    nav:['Ensaios','Galeria','Pacotes','Contato'],
    badge:'FOTOGRAFIA EDITORIAL',
    headline:'Momentos reais registrados com cinema e luz',
    subtitle:'Ensaios urbanos, retratos autorais, eventos e fotografia de produtos em estúdio próprio.',
    cta:'Solicitar orçamento',cta2:'Ver ensaios',
    primary:'#f59e0b',secondary:'#fbbf24',bg:'#0b0b0e',surface:'#141419',text:'#f8fafc',muted:'#a1a1aa',border:'#262630',
    fontDisplay:'"Playfair Display",Georgia,serif',
    stats:[['180+','Ensaios'],['5 dias','Entrega'],['SP/RJ','Cobertura']],
    items:[
      {name:'Ensaio Urbano Noturno',desc:'Sequência com 45 fotos tratadas em alta.',price:490.0,tag:'Retrato',img:'/public/templates/portfolio-fotografo.jpg'},
      {name:'Sessão Estúdio Clean',desc:'Fundo branco infinito para marcas e retratos.',price:620.0,tag:'Estúdio',img:'/public/templates/extra-photo-2.jpg'},
      {name:'Cobertura Editorial',desc:'Meio período com entrega rápida em galeria.',price:980.0,tag:'Evento',img:'/public/templates/forma-galeria.jpg'},
      {name:'Still para Produtos',desc:'Fotos detalhadas em luz suave de catálogo.',price:750.0,tag:'Produto',img:'/public/templates/cosmeticos-glow.jpg'}
    ],
    storyTitle:'Direção leve para você se sentir à vontade',
    storyText:'Do planejamento de figurino ao tratamento final de cor, cada sessão é pensada para gerar imagens atemporais.',
    highlights:[['Galeria privada','Link em alta resolução para baixar.'],['Cor autoral','Tratamento fino em cada foto.'],['Data flexível','Reagendamento simples.']],
    hours:'Ter a Dom · 08h às 20h',address:'Estúdio Vila Madalena · São Paulo',contact:'@rafaelluz.foto · (11) 98841-9020'
  },
  'portfolio-designer':{
    mode:'light',layout:'portfolio',kind:'portfolio',
    brand:'Clara Mendes Design',
    nav:['Trabalhos','Processo','Planos','Contato'],
    badge:'BRANDING & WEB',
    headline:'Interfaces bonitas que facilitam cada clique',
    subtitle:'Criação de identidades visuais, landing pages e protótipos interativos sob medida.',
    cta:'Entrar em contato',cta2:'Ver trabalhos',
    primary:'#6366f1',secondary:'#a855f7',bg:'#f6f7fb',surface:'#ffffff',text:'#151326',muted:'#615d7a',border:'#e4e2f2',
    fontDisplay:'"Plus Jakarta Sans",sans-serif',
    stats:[['65+','Entregas'],['7 dias','Prazo base'],['100%','Responsivo']],
    items:[
      {name:'Brandbook Café Raiz',desc:'Paleta, tipografia e aplicações de marca.',price:1400.0,tag:'Identidade',img:'/public/templates/portfolio-designer.jpg'},
      {name:'Site Estúdio Aura',desc:'Página responsiva com micro-interações.',price:1900.0,tag:'Web Design',img:'/public/templates/extra-design-2.jpg'},
      {name:'Kit Social Editorial',desc:'20 templates editáveis com guia visual.',price:680.0,tag:'Social',img:'/public/templates/lume-design.jpg'},
      {name:'Protótipo App Fit',desc:'Fluxo completo testável no Figma.',price:2200.0,tag:'UI/UX',img:'/public/templates/landing-app.jpg'}
    ],
    storyTitle:'Clareza visual do rascunho ao lançamento',
    storyText:'Cada projeto começa com um diagnóstico simples e evolui em etapas visuais para você aprovar com tranquilidade.',
    highlights:[['Visual consistente','Guia completo de cores e fontes.'],['Mobile first','Pensado primeiro para celular.'],['Sem mistério','Prazos e revisões definidos.']],
    hours:'Seg a Sex · 09h às 18h',address:'Florianópolis / SC · Atendimento online',contact:'clara@claramendes.design · (48) 99123-7788'
  },
  'portfolio-barbeiro':{
    mode:'dark',layout:'immersive',kind:'portfolio',
    brand:'Bruno Navas Barber',
    nav:['Cortes','Serviços','Galeria','Agendar'],
    badge:'ESTILO & PRECISÃO',
    headline:'Corte alinhado, barba na régua e zero pressa',
    subtitle:'Atendimento individualizado com acabamento clássico, degradê suave e toalha quente.',
    cta:'Agendar horário',cta2:'Ver serviços',
    primary:'#d97706',secondary:'#f59e0b',bg:'#0f0c09',surface:'#1a1510',text:'#fef9f2',muted:'#b5a48e',border:'#2e241b',
    fontDisplay:'"Space Grotesk",sans-serif',
    stats:[['10 anos','De bancada'],['45 min','Por corte'],['5,0','No Google']],
    items:[
      {name:'Corte Degradê Navalhado',desc:'Acabamento preciso com finalização em pomada.',price:55.0,tag:'Favorito',img:'/public/templates/portfolio-barbeiro.jpg'},
      {name:'Barba com Toalha Quente',desc:'Modelagem completa, óleo e balm refrescante.',price:45.0,tag:'Clássico',img:'/public/templates/barbearia-prime.jpg'},
      {name:'Combo Corte + Barba',desc:'Visual completo com hidratação rápida.',price:90.0,tag:'Combo',img:'/public/templates/portfolio-barbeiro.jpg'},
      {name:'Sobrancelha & Acabamento',desc:'Limpeza discreta e contorno natural.',price:25.0,tag:'Rápido',img:'/public/templates/barbearia-prime.jpg'}
    ],
    storyTitle:'Cuidado nos mínimos detalhes',
    storyText:'Ambiente reservado, café passado na hora e conversa leve enquanto você renova o visual.',
    highlights:[['Hora marcada','Sem fila nem espera demorada.'],['Produtos premium','Pomadas matte e óleos naturais.'],['Estilo sob medida','Corte pensado para o seu rosto.']],
    hours:'Ter a Sáb · 09h às 20h',address:'Rua dos Bandeirantes, 310 · Campinas',contact:'@brunonavas.barber · (19) 98765-3322'
  },
  'pulsar-app':{
    mode:'dark',layout:'product',kind:'landing',
    brand:'Pulsar App',
    nav:['Recursos','Como funciona','Planos','Baixar'],
    badge:'NOVO APLICATIVO',
    headline:'Organize sua rotina inteira em segundos',
    subtitle:'Tarefas, hábitos e metas em uma interface rápida, bonita e sincronizada em todos os aparelhos.',
    cta:'Baixar grátis',cta2:'Ver recursos',
    primary:'#a855f7',secondary:'#60a5fa',bg:'#0b0916',surface:'#141126',text:'#f5f3ff',muted:'#a59fc4',border:'#272145',
    fontDisplay:'"Space Grotesk",sans-serif',
    stats:[['120k','Usuários'],['4,9','Na loja'],['0,2s','Resposta']],
    items:[
      {name:'Quadro de Foco Diário',desc:'Prioridades do dia em cartões simples.',price:0,tag:'Incluso',img:'/public/templates/pulsar-app.jpg'},
      {name:'Lembretes Inteligentes',desc:'Alertas no horário certo sem poluição.',price:0,tag:'Incluso',img:'/public/templates/landing-app.jpg'},
      {name:'Sincronização em Nuvem',desc:'Continue do celular para o notebook.',price:0,tag:'Instantâneo',img:'/public/templates/pulsar-app.jpg'},
      {name:'Plano Pulsar Plus',desc:'Temas extras e histórico ilimitado.',price:14.9,tag:'Mensal',img:'/public/templates/landing-app.jpg'}
    ],
    storyTitle:'Feito para manter o foco leve',
    storyText:'Nada de menus confusos. Abra o Pulsar, marque suas três metas principais e acompanhe o progresso com calma.',
    highlights:[['Modo escuro nativo','Confortável para usar à noite.'],['Offline first','Funciona mesmo sem internet.'],['Widgets prontos','Veja tarefas direto na tela inicial.']],
    hours:'Suporte diário no app',address:'Disponível para iOS e Android',contact:'suporte@pulsarapp.io · @pulsarapp'
  },
  'barbearia-prime':{
    mode:'dark',layout:'immersive',kind:'landing',
    brand:'Barbearia Prime',
    nav:['Experiência','Serviços','Equipe','Agendar'],
    badge:'TRADIÇÃO & MODERNO',
    headline:'Seu corte, seu tempo, no padrão Prime',
    subtitle:'Barbearia completa com poltronas confortáveis, bebidas cortesia e barbeiros experientes.',
    cta:'Agendar agora',cta2:'Ver tabela',
    primary:'#ec4899',secondary:'#a855f7',bg:'#0d0912',surface:'#17111f',text:'#fdf4ff',muted:'#b8a9c9',border:'#2a2038',
    fontDisplay:'"Space Grotesk",sans-serif',
    stats:[['4','Barbeiros'],['09–21h','Aberto'],['100%','Climatizado']],
    items:[
      {name:'Corte Prime',desc:'Lavagem, corte sob medida e finalização.',price:65.0,tag:'Assinatura',img:'/public/templates/barbearia-prime.jpg'},
      {name:'Barba Spa',desc:'Vapor, toalha quente e navalha precisa.',price:50.0,tag:'Relax',img:'/public/templates/portfolio-barbeiro.jpg'},
      {name:'Plano Mensal Corte',desc:'Até 4 cortes por mês com agendamento VIP.',price:149.0,tag:'Plano',img:'/public/templates/barbearia-prime.jpg'},
      {name:'Combo Pai & Filho',desc:'Dois cortes lado a lado com café.',price:110.0,tag:'Especial',img:'/public/templates/portfolio-barbeiro.jpg'}
    ],
    storyTitle:'Mais do que um corte rápido',
    storyText:'Um espaço pensado para desacelerar no meio da semana e sair pronto para qualquer compromisso.',
    highlights:[['Café e bebida','Cortesia em todo atendimento.'],['Estacionamento fácil','Vagas na porta.'],['Agenda online','Escolha dia e profissional.']],
    hours:'Seg a Sáb · 09h às 21h',address:'Av. Brasil, 740 · Ribeirão Preto',contact:'@barbeariaprime.rp · (16) 99200-1122'
  },
  'landing-curso-online':{
    mode:'light',layout:'course',kind:'landing',
    brand:'Método Criativo',
    nav:['Módulos','Bônus','Inscrição','Dúvidas'],
    badge:'TURMA ABERTA',
    headline:'Domine design de interfaces do zero à prática',
    subtitle:'Aulas curtas e diretas em vídeo com projetos reais para montar um portfólio forte no seu ritmo.',
    cta:'Garantir minha vaga',cta2:'Ver módulos',
    primary:'#7c3aed',secondary:'#ec4899',bg:'#f7f4ff',surface:'#ffffff',text:'#1b1133',muted:'#64587e',border:'#e6ddfa',
    fontDisplay:'"Plus Jakarta Sans",sans-serif',
    stats:[['6','Módulos'],['42','Aulas'],['1 ano','Acesso']],
    items:[
      {name:'Módulo 1 · Fundamentos',desc:'Cores, contraste, espaçamento e hierarquia.',price:0,tag:'8 aulas',img:'/public/templates/landing-curso-online.jpg'},
      {name:'Módulo 2 · Tipografia',desc:'Combinação de fontes e leitura no celular.',price:0,tag:'6 aulas',img:'/public/templates/extra-study-2.jpg'},
      {name:'Módulo 3 · Projetos Reais',desc:'Construção passo a passo de 3 sites completos.',price:0,tag:'12 aulas',img:'/public/templates/lume-design.jpg'},
      {name:'Acesso Completo + Bônus',desc:'Todas as aulas, templates e comunidade.',price:197.0,tag:'Turma 2026',img:'/public/templates/landing-curso-online.jpg'}
    ],
    storyTitle:'Aprenda criando projetos de verdade',
    storyText:'Sem teoria cansativa: cada módulo termina com uma peça pronta para revisar, melhorar e colocar no portfólio.',
    highlights:[['Aulas objetivas','Vídeos de 8 a 15 minutos.'],['Certificado incluso','Emitido ao concluir as aulas.'],['Garantia de 7 dias','Teste com total tranquilidade.']],
    hours:'Acesso 24h pela plataforma',address:'100% online · Celular ou computador',contact:'alunos@metodocriativo.com.br'
  },
  'landing-app':{
    mode:'light',layout:'product',kind:'landing',
    brand:'Fluxo Mobile',
    nav:['Recursos','Telas','Avaliações','Baixar'],
    badge:'DISPONÍVEL AGORA',
    headline:'Seu dia inteiro mais leve na palma da mão',
    subtitle:'Um aplicativo rápido para planejar listas, compromissos e notas em segundos com visual limpo.',
    cta:'Baixar aplicativo',cta2:'Conhecer telas',
    primary:'#2563eb',secondary:'#38bdf8',bg:'#f3f8ff',surface:'#ffffff',text:'#0d1c38',muted:'#566987',border:'#dbe8fb',
    fontDisplay:'"Plus Jakarta Sans",sans-serif',
    stats:[['4,9★','Avaliação'],['50k+','Downloads'],['Grátis','Para começar']],
    items:[
      {name:'Captura Instantânea',desc:'Anote uma ideia em um toque na tela inicial.',price:0,tag:'Recurso',img:'/public/templates/landing-app.jpg'},
      {name:'Agenda Colorida',desc:'Separe estudo, trabalho e lazer por tags.',price:0,tag:'Recurso',img:'/public/templates/pulsar-app.jpg'},
      {name:'Modo Foco',desc:'Timer limpo sem distrações nem anúncios.',price:0,tag:'Incluso',img:'/public/templates/landing-app.jpg'},
      {name:'Fluxo Pro',desc:'Backup automático e temas exclusivos.',price:19.9,tag:'Opcional',img:'/public/templates/pulsar-app.jpg'}
    ],
    storyTitle:'Desenhado para ser rápido de verdade',
    storyText:'Abre em menos de um segundo, sincroniza silenciosamente e mantém tudo organizado sem exigir esforço.',
    highlights:[['Visual leve','Inspirado nos melhores apps nativos.'],['Privacidade total','Seus dados ficam protegidos.'],['Multiplataforma','Celular, tablet e navegador.']],
    hours:'Atualizações mensais',address:'App Store & Google Play',contact:'oi@fluxomobile.app · @fluxomobile'
  },
  'landing-produto':{
    mode:'dark',layout:'product',kind:'landing',
    brand:'Aura One ANC',
    nav:['Visão geral','Som','Ficha','Comprar'],
    badge:'EDIÇÃO STUDIO',
    headline:'Silêncio absoluto. Som cristalino em cada nota.',
    subtitle:'Fone sem fio com cancelamento ativo de ruído, bateria de 42 horas e almofadas em espuma viscoelástica.',
    cta:'Comprar agora',cta2:'Ver ficha técnica',
    primary:'#0ea5e9',secondary:'#38bdf8',bg:'#090d14',surface:'#111926',text:'#f0f9ff',muted:'#94a3b8',border:'#1e2d44',
    fontDisplay:'"Space Grotesk",sans-serif',
    stats:[['42h','Bateria'],['-40dB','Cancelamento'],['240g','Peso leve']],
    items:[
      {name:'Aura One Preto Fosco',desc:'Acabamento anodizado com case rígido.',price:699.0,tag:'Mais pedido',img:'/public/templates/landing-produto.jpg'},
      {name:'Aura One Prata Lunar',desc:'Visual clean com almofadas bege claras.',price:699.0,tag:'Novo',img:'/public/templates/extra-product-2.jpg'},
      {name:'Cabo P2 Trançado',desc:'Áudio sem latência para edição e estúdio.',price:79.0,tag:'Acessório',img:'/public/templates/landing-produto.jpg'},
      {name:'Case Rígido de Viagem',desc:'Proteção interna em microfibra macia.',price:119.0,tag:'Acessório',img:'/public/templates/extra-product-2.jpg'}
    ],
    storyTitle:'Conforto feito para horas de uso',
    storyText:'Arco balanceado, microfones com redução de vento e carregamento rápido: 10 minutos na tomada garantem 5 horas de música.',
    highlights:[['Bluetooth 5.4','Conexão simultânea em 2 aparelhos.'],['Garantia 2 anos','Suporte técnico nacional.'],['Envio protegido','Frete rápido com rastreio.']],
    hours:'Suporte Seg a Sáb · 08h às 20h',address:'Loja online oficial · Entrega nacional',contact:'contato@auraone.tech · @auraone'
  },
  'mesa-verde':{
    mode:'light',layout:'editorial',kind:'restaurant',
    brand:'Mesa Verde',
    nav:['Cardápio','Especiais','Ambiente','Reservar'],
    badge:'COZINHA CONTEMPORÂNEA',
    headline:'Ingredientes frescos direto do produtor à mesa',
    subtitle:'Pratos leves, ervas orgânicas e receitas sazonais servidas em um ambiente tranquilo.',
    cta:'Pedir agora',cta2:'Ver cardápio',
    primary:'#059669',secondary:'#10b981',bg:'#f3faf6',surface:'#ffffff',text:'#0f261e',muted:'#517064',border:'#d6ece1',
    fontDisplay:'"Playfair Display",Georgia,serif',
    stats:[['100%','Sazonal'],['25 min','Retirada'],['4,9','Avaliação']],
    items:[
      {name:'Bowl Mediterrâneo',desc:'Quinoa, legumes assados, homus e ervas.',price:48.0,tag:'Leve',img:'/public/templates/mesa-verde.jpg'},
      {name:'Risoto de Limão Siciliano',desc:'Cremoso com castanhas tostadas e rúcula.',price:56.0,tag:'Chef',img:'/public/templates/mesa-verde.jpg'},
      {name:'Salada Verde da Casa',desc:'Folhas frescas, abacate e vinagrete cítrico.',price:36.0,tag:'Fresco',img:'/public/templates/extra-acai-2.jpg'},
      {name:'Suco Prensa Verde',desc:'Couve, maçã verde, hortelã e gengibre.',price:18.0,tag:'Natural',img:'/public/templates/acai-da-praia.jpg'}
    ],
    storyTitle:'Cozinha de estação sem complicação',
    storyText:'Nosso menu muda conforme a safra local para garantir sabor vivo, cores naturais e preparos feitos na hora.',
    highlights:[['Opções veganas','Metade do cardápio é vegetal.'],['Entrega térmica','Embalagem compostável.'],['Mesa ao ar livre','Jardim interno arejado.']],
    hours:'Ter a Dom · 11h30 às 22h',address:'Rua Harmonia, 420 · São Paulo',contact:'@mesaverde.sp · (11) 98110-5500'
  },
  'brava-cafe':{
    mode:'light',layout:'editorial',kind:'restaurant',
    brand:'Brava Café',
    nav:['Bebidas','Padaria','Espaço','Pedir'],
    badge:'TORRA ARTESANAL',
    headline:'Café especial passado na hora e pão quentinho',
    subtitle:'Grãos selecionados de pequenas fazendas, métodos filtrados e acompanhamentos frescos o dia todo.',
    cta:'Fazer pedido',cta2:'Ver menu',
    primary:'#b45309',secondary:'#f59e0b',bg:'#fcf7f0',surface:'#ffffff',text:'#2a180a',muted:'#7a5e48',border:'#eee0cf',
    fontDisplay:'"Playfair Display",Georgia,serif',
    stats:[['88 pts','Grãos'],['V60','Métodos'],['07h30','Abertura']],
    items:[
      {name:'Latte Caramelo Salgado',desc:'Espresso duplo com leite vaporizado cremoso.',price:19.0,tag:'Favorito',img:'/public/templates/brava-cafe.jpg'},
      {name:'V60 Mantiqueira',desc:'Notas suaves de chocolate e fruta madura.',price:16.0,tag:'Filtrado',img:'/public/templates/brava-cafe.jpg'},
      {name:'Croissant Manteiga',desc:'Folhado crocante assado toda manhã.',price:15.0,tag:'Fornada',img:'/public/templates/extra-pizza-2.jpg'},
      {name:'Combo Manhã Brava',desc:'Café filtrado + pão na chapa + suco.',price:32.0,tag:'Combo',img:'/public/templates/brava-cafe.jpg'}
    ],
    storyTitle:'A pausa boa no meio da manhã',
    storyText:'Torramos nossos grãos semanalmente em pequenos lotes para que cada xícara tenha aroma fresco e doçura natural.',
    highlights:[['Wi-Fi rápido','Mesas amplas para trabalhar.'],['Leite vegetal','Opções aveia e amêndoas.'],['Grãos em pacote','Leve para fazer em casa.']],
    hours:'Seg a Dom · 07h30 às 19h30',address:'Rua dos Girassóis, 198 · Belo Horizonte',contact:'@bravacafe.bh · (31) 98830-1919'
  },
  'pizzaria-forno-alto':{
    mode:'dark',layout:'immersive',kind:'restaurant',
    brand:'Pizzaria Forno Alto',
    nav:['Cardápio','Combos','O Forno','Pedir'],
    badge:'FORNO A LENHA 480°C',
    headline:'Massa leve de longa fermentação e borda crocante',
    subtitle:'Fermentação natural de 48 horas, molho de tomate pelado e ingredientes frescos direto do forno.',
    cta:'Pedir agora',cta2:'Ver cardápio',
    primary:'#dc2626',secondary:'#f97316',bg:'#110b09',surface:'#1d1310',text:'#fff7f2',muted:'#c4a99d',border:'#34211b',
    fontDisplay:'"Playfair Display",Georgia,serif',
    stats:[['48h','Fermentação'],['480°C','Forno a lenha'],['35 min','Entrega']],
    items:[
      {name:'Margherita Especial',desc:'Molho San Marzano, muçarela fresca e manjericão.',price:58.0,tag:'Clássica',img:'/public/templates/pizzaria-forno-alto.jpg'},
      {name:'Calabresa Artesanal',desc:'Fatia fina, cebola roxa caramelizada e orégano.',price:62.0,tag:'Mais pedida',img:'/public/templates/extra-pizza-2.jpg'},
      {name:'Quatro Queijos Trufada',desc:'Muçarela, gorgonzola, parmesão e fio de azeite.',price:68.0,tag:'Chef',img:'/public/templates/pizzaria-forno-alto.jpg'},
      {name:'Combo Noite Forno Alto',desc:'2 pizzas grandes + borda recheada + refri 2L.',price:119.0,tag:'Combo',img:'/public/templates/extra-pizza-2.jpg'}
    ],
    storyTitle:'O segredo está no tempo da massa',
    storyText:'Nossa farinha italiana descansa por dois dias em câmara fria para resultar em uma pizza leve, aerada e fácil de saborear.',
    highlights:[['Forno de tijolo','Assada em apenas 90 segundos.'],['Caixa térmica','Chega quentinha na porta.'],['Borda opcional','Catupiry, cheddar ou tradicional.']],
    hours:'Ter a Dom · 18h às 23h30',address:'Av. dos Eucaliptos, 615 · São Paulo',contact:'@fornoalto.pizza · (11) 99450-1212'
  },
  'hamburgueria-smash':{
    mode:'dark',layout:'immersive',kind:'restaurant',
    brand:'Smash House',
    nav:['Cardápio','Combos','Porções','Pedir'],
    badge:'CROCANTE NA CHAPA',
    headline:'Smash duplo bem selado, queijo derretendo e pão macio',
    subtitle:'Blend bovino fresco prensado na chapa quente, molho da casa e batata crocante feita na hora.',
    cta:'Pedir agora',cta2:'Ver combos',
    primary:'#ea580c',secondary:'#facc15',bg:'#0e0c0a',surface:'#1a1511',text:'#fffaf0',muted:'#bfb09a',border:'#30251c',
    fontDisplay:'"Space Grotesk",sans-serif',
    stats:[['200°C','Chapa quente'],['100%','Blend fresco'],['30 min','Delivery']],
    items:[
      {name:'Duplo Smash Cheddar',desc:'2 discos 90g, cheddar duplo, cebola e molho.',price:34.9,tag:'Favorito',img:'/public/templates/hamburgueria-smash.jpg'},
      {name:'Bacon Crunch Burger',desc:'Smash duplo, bacon crocante e maionese defumada.',price:39.9,tag:'Mais pedido',img:'/public/templates/extra-burger-2.jpg'},
      {name:'Combo House Completo',desc:'Duplo Smash + batata crinkle + refrigerante.',price:46.9,tag:'Combo',img:'/public/templates/hamburgueria-smash.jpg'},
      {name:'Batata Supreme',desc:'Porção crocante com cheddar cremoso e páprica.',price:22.9,tag:'Porção',img:'/public/templates/extra-burger-2.jpg'}
    ],
    storyTitle:'Sem frescura: só crocância e sabor',
    storyText:'Prensamos cada carne direto no pedido para criar aquela casquinha dourada inconfundível e manter o pão brioche sempre quentinho.',
    highlights:[['Pão brioche fresco','Tostado na manteiga clarificada.'],['Molhos autorais','Defumado, alho e picante suave.'],['Retirada expressa','Peça online e retire em 15 min.']],
    hours:'Qua a Dom · 18h às 00h',address:'Rua da Consolação, 1120 · São Paulo',contact:'@smashhouse.sp · (11) 99771-4040'
  },
  'acai-da-praia':{
    mode:'light',layout:'editorial',kind:'restaurant',
    brand:'Açaí da Praia',
    nav:['Bowls','Adicionais','Combos','Pedir'],
    badge:'VERÃO O ANO TODO',
    headline:'Açaí cremoso de verdade com frutas frescas do dia',
    subtitle:'Bowls geladinhos, granola crocante e coberturas caprichadas para refrescar qualquer tarde.',
    cta:'Montar meu açaí',cta2:'Ver sabores',
    primary:'#9333ea',secondary:'#ec4899',bg:'#faf4ff',surface:'#ffffff',text:'#241038',muted:'#6f5685',border:'#ebd9fb',
    fontDisplay:'"Plus Jakarta Sans",sans-serif',
    stats:[['100%','Polpa pura'],['18','Toppings'],['Gelado','Na medida']],
    items:[
      {name:'Bowl Praia 500ml',desc:'Açaí cremoso, banana, morango e granola.',price:26.9,tag:'Clássico',img:'/public/templates/acai-da-praia.jpg'},
      {name:'Bowl Tropical 700ml',desc:'Manga, kiwi, coco ralado e leite condensado.',price:34.9,tag:'Grande',img:'/public/templates/extra-acai-2.jpg'},
      {name:'Açaí Fit Zero',desc:'Batido sem açúcar com whey, morango e chia.',price:31.9,tag:'Fit',img:'/public/templates/acai-da-praia.jpg'},
      {name:'Combo Dupla da Praia',desc:'2 bowls de 500ml + 4 adicionais à escolha.',price:49.9,tag:'Combo',img:'/public/templates/extra-acai-2.jpg'}
    ],
    storyTitle:'Refrescância direto da Amazônia',
    storyText:'Trabalhamos com polpa cremosa sem gelo excessivo, frutas cortadas na manhã e embalagens firmes para delivery.',
    highlights:[['Zero cristalização','Textura aveludada até o fim.'],['Monte do seu jeito','Frutas, cremes e crocantes.'],['Pedido rápido','Pronto para entrega ou retirada.']],
    hours:'Todos os dias · 12h às 22h30',address:'Av. Atlântica, 890 · Santos',contact:'@acaidapraia.br · (13) 99600-8080'
  }
};

/* Constrói o site completo e interativo (HTML standalone para iframe srcdoc) */
window.buildDripzySiteHTML=function(model,custom){
  const spec=window.DRIPZY_SITE_SPECS[model.id]||window.DRIPZY_SITE_SPECS['sole-studio'];
  const c=custom||{};
  const origin=typeof location!=='undefined'?location.origin:'';
  const brand=String(c.name||spec.brand||model.name||'Seu negócio').trim();
  const headline=String(c.headline||spec.headline||'').trim();
  const subtitle=String(c.subtitle||spec.subtitle||'').trim();
  const storyText=String(c.about||spec.storyText||'').trim();
  const ctaLabel=String(c.ctaLabel||spec.cta||'Entrar em contato').trim();
  const contactText=String(c.contact||spec.contact||'').trim();
  const primary=safeColor(c.primaryColor,spec.primary);
  const secondary=safeColor(c.secondaryColor,spec.secondary);
  const heroImg=safeImg(c.heroImage||model.image,origin);
  const isDark=spec.mode==='dark';
  const isStore=spec.kind==='store';
  const isRest=spec.kind==='restaurant';
  const hasCart=isStore||isRest;
  const itemAction=isRest?'Pedir':(isStore?'Comprar':(spec.kind==='portfolio'?'Ver detalhe':'Selecionar'));
  const items=(spec.items||[]).map((it,idx)=>{
    const customImg=Array.isArray(c.itemImages)&&c.itemImages[idx]?c.itemImages[idx]:'';
    return {
      idx:idx,
      name:it.name,
      desc:it.desc,
      price:Number(it.price||0),
      tag:it.tag||'',
      img:safeImg(customImg||it.img||model.image,origin)
    };
  });
  const itemsJson=JSON.stringify(items).replace(/</g,'\\u003c');
  const navLinks=spec.nav||['Início','Destaques','Sobre','Contato'];
  const navTargets=['#top','#catalogo','#sobre','#contato'];

  const heroMarkup=(spec.layout==='editorial'||spec.layout==='portfolio'||spec.layout==='course')
    ?'<section class="hero hero-split" id="top">'+
       '<div class="hero-copy">'+
         '<span class="eyebrow">'+esc(spec.badge)+'</span>'+
         '<h1>'+esc(headline)+'</h1>'+
         '<p class="lead">'+esc(subtitle)+'</p>'+
         '<div class="hero-actions">'+
           '<button class="btn-primary" type="button" data-hero-cta>'+esc(ctaLabel)+'</button>'+
           '<a class="btn-ghost" href="#catalogo">'+esc(spec.cta2||'Explorar')+'</a>'+
         '</div>'+
         '<div class="stats">'+spec.stats.map(s=>'<div class="stat"><strong>'+esc(s[0])+'</strong><span>'+esc(s[1])+'</span></div>').join('')+'</div>'+
       '</div>'+
       '<div class="hero-media"><img src="'+esc(heroImg)+'" alt="'+esc(brand)+'"><div class="hero-float">'+esc(brand)+'</div></div>'+
     '</section>'
    :'<section class="hero hero-immersive" id="top">'+
       '<img class="hero-bg-img" src="'+esc(heroImg)+'" alt="'+esc(brand)+'">'+
       '<div class="hero-scrim"></div>'+
       '<div class="hero-inner">'+
         '<span class="eyebrow">'+esc(spec.badge)+'</span>'+
         '<h1>'+esc(headline)+'</h1>'+
         '<p class="lead">'+esc(subtitle)+'</p>'+
         '<div class="hero-actions">'+
           '<button class="btn-primary" type="button" data-hero-cta>'+esc(ctaLabel)+'</button>'+
           '<a class="btn-ghost light" href="#catalogo">'+esc(spec.cta2||'Explorar')+'</a>'+
         '</div>'+
         '<div class="stats on-dark">'+spec.stats.map(s=>'<div class="stat"><strong>'+esc(s[0])+'</strong><span>'+esc(s[1])+'</span></div>').join('')+'</div>'+
       '</div>'+
     '</section>';

  const sectionHeading=isRest?'Nosso cardápio':(isStore?'Produtos em destaque':(spec.kind==='portfolio'?'Trabalhos selecionados':'O que está incluso'));

  const cardsHtml=items.map(it=>
    '<article class="card">'+
      '<div class="card-media"><img src="'+esc(it.img)+'" alt="'+esc(it.name)+'" loading="lazy">'+(it.tag?'<span class="tag">'+esc(it.tag)+'</span>':'')+'</div>'+
      '<div class="card-body">'+
        '<h3>'+esc(it.name)+'</h3>'+
        '<p>'+esc(it.desc)+'</p>'+
        '<div class="card-foot">'+
          (it.price>0?'<strong class="price">'+esc(fmtBRL(it.price))+'</strong>':'<span class="price-soft">Sob consulta</span>')+
          '<button type="button" class="btn-item" data-item="'+it.idx+'">'+esc(itemAction)+'</button>'+
        '</div>'+
      '</div>'+
    '</article>'
  ).join('');

  return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+
  '<title>'+esc(brand)+'</title>'+
  '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'+
  '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@600;700;800&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet">'+
  '<style>'+
  ':root{--bg:'+spec.bg+';--surface:'+spec.surface+';--text:'+spec.text+';--muted:'+spec.muted+';--border:'+spec.border+';--primary:'+primary+';--secondary:'+secondary+';--fd:'+spec.fontDisplay+';--fb:"Inter",system-ui,sans-serif}'+
  '*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:76px}body{margin:0;background:var(--bg);color:var(--text);font-family:var(--fb);-webkit-font-smoothing:antialiased;overflow-x:hidden}'+
  'a{color:inherit;text-decoration:none}button{font:inherit;cursor:pointer}'+
  '.nav{position:sticky;top:0;z-index:40;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 18px;background:'+(isDark?'rgba(13,13,16,.84)':'rgba(255,255,255,.86)')+';backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border-bottom:1px solid var(--border)}'+
  '.brand{font-family:var(--fd);font-weight:700;font-size:1.12rem;letter-spacing:-.02em;display:flex;align-items:center;gap:8px;white-space:nowrap}'+
  '.brand-dot{width:10px;height:10px;border-radius:50%;background:linear-gradient(135deg,var(--primary),var(--secondary));box-shadow:0 0 12px var(--primary)}'+
  '.nav-links{display:none;align-items:center;gap:20px;font-size:.9rem;font-weight:600;color:var(--muted)}'+
  '.nav-links a:hover{color:var(--text)}'+
  '.nav-right{display:flex;align-items:center;gap:8px}'+
  '.nav-btn{border:0;border-radius:999px;padding:9px 15px;font-size:.82rem;font-weight:700;background:var(--primary);color:#fff;display:inline-flex;align-items:center;gap:6px;white-space:nowrap;box-shadow:0 8px 20px -10px var(--primary)}'+
  '.nav-badge{display:inline-grid;place-items:center;min-width:18px;height:18px;padding:0 5px;border-radius:999px;background:rgba(255,255,255,.28);font-size:11px;font-weight:800}'+
  '.hero-split{max-width:1120px;margin:0 auto;padding:28px 18px 34px;display:grid;gap:24px;align-items:center}'+
  '.eyebrow{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;font-size:11px;font-weight:800;letter-spacing:.08em;background:'+(isDark?'rgba(255,255,255,.12)':'rgba(15,23,42,.06)')+';color:'+(isDark?'#fff':'var(--primary)')+';border:1px solid '+(isDark?'rgba(255,255,255,.2)':'var(--border)')+'}'+
  '.hero h1{margin:14px 0 10px;font-family:var(--fd);font-size:clamp(1.95rem,7vw,3.3rem);line-height:1.06;letter-spacing:-.03em}'+
  '.lead{margin:0;color:var(--muted);font-size:clamp(.95rem,2.6vw,1.08rem);line-height:1.58;max-width:52ch}'+
  '.hero-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}'+
  '.btn-primary{border:0;border-radius:14px;padding:13px 22px;font-weight:700;font-size:.94rem;color:#fff;background:linear-gradient(135deg,var(--primary),var(--secondary));box-shadow:0 14px 28px -14px var(--primary)}'+
  '.btn-ghost{border:1px solid var(--border);border-radius:14px;padding:12px 18px;font-weight:700;font-size:.92rem;display:inline-flex;align-items:center;color:var(--text);background:var(--surface)}'+
  '.btn-ghost.light{border-color:rgba(255,255,255,.45);color:#fff;background:rgba(255,255,255,.14);backdrop-filter:blur(10px)}'+
  '.stats{display:flex;flex-wrap:wrap;gap:18px;margin-top:24px;padding-top:18px;border-top:1px solid var(--border)}'+
  '.stats.on-dark{border-color:rgba(255,255,255,.22)}'+
  '.stat strong{display:block;font-family:var(--fd);font-size:1.2rem;font-weight:700}'+
  '.stat span{display:block;font-size:.76rem;color:var(--muted);margin-top:2px}'+
  '.stats.on-dark .stat span{color:rgba(255,255,255,.78)}'+
  '.hero-media{position:relative;border-radius:26px;overflow:hidden;aspect-ratio:16/11;box-shadow:0 26px 56px -28px rgba(0,0,0,.38);border:1px solid var(--border)}'+
  '.hero-media img{width:100%;height:100%;object-fit:cover;display:block}'+
  '.hero-float{position:absolute;left:14px;bottom:14px;padding:8px 13px;border-radius:999px;font-size:.78rem;font-weight:700;color:#fff;background:rgba(15,15,24,.58);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.26)}'+
  '.hero-immersive{position:relative;min-height:460px;display:flex;align-items:flex-end;overflow:hidden;color:#fff}'+
  '.hero-bg-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0}'+
  '.hero-scrim{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,10,14,.32) 0%,rgba(10,10,14,.64) 55%,rgba(10,10,14,.92) 100%);z-index:1}'+
  '.hero-inner{position:relative;z-index:2;width:100%;max-width:1120px;margin:0 auto;padding:56px 18px 34px}'+
  '.hero-inner .lead{color:rgba(255,255,255,.86)}'+
  '.section{max-width:1120px;margin:0 auto;padding:42px 18px}'+
  '.sec-head{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:20px}'+
  '.sec-head h2{margin:0;font-family:var(--fd);font-size:clamp(1.45rem,5vw,2.15rem);letter-spacing:-.025em}'+
  '.sec-head span{font-size:.86rem;color:var(--muted)}'+
  '.grid{display:grid;grid-template-columns:1fr;gap:16px}'+
  '.card{background:var(--surface);border:1px solid var(--border);border-radius:22px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 16px 36px -26px rgba(0,0,0,.35)}'+
  '.card-media{position:relative;aspect-ratio:16/10;overflow:hidden;background:#1f1f27}'+
  '.card-media img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .35s ease}'+
  '.card:hover .card-media img{transform:scale(1.04)}'+
  '.tag{position:absolute;top:10px;left:10px;padding:5px 10px;border-radius:999px;font-size:11px;font-weight:700;background:rgba(255,255,255,.88);color:#111}'+
  '.card-body{padding:15px;display:flex;flex-direction:column;flex:1;gap:8px}'+
  '.card-body h3{margin:0;font-family:var(--fd);font-size:1.08rem;line-height:1.25}'+
  '.card-body p{margin:0;font-size:.86rem;line-height:1.48;color:var(--muted);flex:1}'+
  '.card-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:8px;padding-top:11px;border-top:1px solid var(--border)}'+
  '.price{font-family:var(--fd);font-size:1.08rem;font-weight:800;color:var(--text)}'+
  '.price-soft{font-size:.8rem;font-weight:700;color:var(--muted)}'+
  '.btn-item{border:0;border-radius:12px;padding:10px 16px;font-size:.83rem;font-weight:700;color:#fff;background:var(--primary)}'+
  '.story{background:var(--surface);border:1px solid var(--border);border-radius:26px;padding:24px 20px;display:grid;gap:20px}'+
  '.story h2{margin:0 0 8px;font-family:var(--fd);font-size:1.5rem}'+
  '.story p{margin:0;color:var(--muted);line-height:1.62;font-size:.94rem}'+
  '.hl-grid{display:grid;gap:12px}'+
  '.hl{padding:14px;border-radius:16px;border:1px solid var(--border);background:var(--bg)}'+
  '.hl strong{display:block;font-size:.9rem;margin-bottom:4px}'+
  '.hl span{display:block;font-size:.82rem;color:var(--muted);line-height:1.45}'+
  '.footer{margin-top:16px;border-top:1px solid var(--border);background:var(--surface);padding:34px 18px 40px}'+
  '.footer-in{max-width:1120px;margin:0 auto;display:grid;gap:14px}'+
  '.footer-meta{display:grid;gap:6px;font-size:.86rem;color:var(--muted)}'+
  '.drawer-bg{position:fixed;inset:0;z-index:80;background:rgba(8,8,14,.56);backdrop-filter:blur(6px);display:none;align-items:flex-end;justify-content:center}'+
  '.drawer-bg.open{display:flex}'+
  '.drawer{width:100%;max-width:480px;max-height:84vh;overflow:auto;background:var(--surface);color:var(--text);border-radius:26px 26px 0 0;border:1px solid var(--border);padding:20px 18px 24px}'+
  '.drawer-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}'+
  '.drawer-top h3{margin:0;font-family:var(--fd);font-size:1.18rem}'+
  '.x-btn{border:1px solid var(--border);background:var(--bg);color:var(--text);width:34px;height:34px;border-radius:50%;font-size:18px;display:grid;place-items:center}'+
  '.cart-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 0;border-bottom:1px solid var(--border)}'+
  '.cart-row strong{display:block;font-size:.92rem}.cart-row small{color:var(--muted);font-size:.8rem}'+
  '.qty{display:flex;align-items:center;gap:8px}.qty button{width:28px;height:28px;border-radius:8px;border:1px solid var(--border);background:var(--bg);color:var(--text);font-weight:700}'+
  '.total-row{display:flex;justify-content:space-between;font-weight:800;font-size:1.06rem;margin:14px 0}'+
  '.field{display:grid;gap:6px;margin-bottom:12px}.field label{font-size:.82rem;font-weight:600;color:var(--muted)}'+
  '.field input,.field textarea{width:100%;padding:11px 12px;border-radius:12px;border:1px solid var(--border);background:var(--bg);color:var(--text);font:inherit;font-size:.92rem}'+
  '.toast{position:fixed;left:50%;bottom:18px;transform:translateX(-50%) translateY(20px);z-index:95;background:#111827;color:#fff;padding:11px 16px;border-radius:999px;font-size:.84rem;font-weight:600;opacity:0;pointer-events:none;transition:.25s ease;white-space:nowrap}'+
  '.toast.show{opacity:1;transform:translateX(-50%) translateY(0)}'+
  '.detail-img{width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:16px;margin-bottom:12px}'+
  '@media(min-width:740px){.nav-links{display:flex}.hero-split{grid-template-columns:1.08fr .92fr;padding:44px 24px}.hero-immersive{min-height:540px}.grid{grid-template-columns:repeat(2,1fr);gap:20px}.hl-grid{grid-template-columns:repeat(3,1fr)}.drawer-bg{align-items:center}.drawer{border-radius:26px}}'+
  '@media(min-width:1020px){.grid{grid-template-columns:repeat(4,1fr)}}'+
  '</style></head><body>'+
  '<header class="nav"><a class="brand" href="#top"><span class="brand-dot"></span><span>'+esc(brand)+'</span></a>'+
  '<nav class="nav-links" aria-label="Menu principal">'+navLinks.map((n,i)=>'<a href="'+(navTargets[i]||'#catalogo')+'">'+esc(n)+'</a>').join('')+'</nav>'+
  '<div class="nav-right"><button type="button" class="nav-btn" id="open-main-drawer">'+esc(hasCart?(isRest?'Pedido':'Sacola'):'Contato')+(hasCart?' <span class="nav-badge" id="cart-count">0</span>':'')+'</button></div></header>'+
  heroMarkup+
  '<section class="section" id="catalogo"><div class="sec-head"><h2>'+esc(sectionHeading)+'</h2><span>'+items.length+' opções</span></div><div class="grid">'+cardsHtml+'</div></section>'+
  '<section class="section" id="sobre"><div class="story"><div><h2>'+esc(spec.storyTitle)+'</h2><p>'+esc(storyText)+'</p></div><div class="hl-grid">'+spec.highlights.map(h=>'<div class="hl"><strong>'+esc(h[0])+'</strong><span>'+esc(h[1])+'</span></div>').join('')+'</div></div></section>'+
  '<footer class="footer" id="contato"><div class="footer-in"><strong class="brand"><span class="brand-dot"></span><span>'+esc(brand)+'</span></strong><div class="footer-meta"><span>'+esc(spec.hours)+'</span><span>'+esc(spec.address)+'</span><span>'+esc(contactText)+'</span></div><div><button type="button" class="btn-primary" id="footer-cta">'+esc(ctaLabel)+'</button></div></div></footer>'+
  '<div class="drawer-bg" id="drawer-bg" role="presentation"><div class="drawer" role="dialog" aria-modal="true"><div class="drawer-top"><h3 id="drawer-title">Resumo</h3><button type="button" class="x-btn" id="drawer-close" aria-label="Fechar">×</button></div><div id="drawer-body"></div></div></div>'+
  '<div class="toast" id="toast" role="status"></div>'+
  '<script>'+
  'var ITEMS='+itemsJson+';var HAS_CART='+String(hasCart)+';var IS_REST='+String(isRest)+';var BRAND='+JSON.stringify(brand).replace(/</g,'\\u003c')+';var CONTACT='+JSON.stringify(contactText).replace(/</g,'\\u003c')+';var cart={};'+
  'function eh(v){return String(v==null?"":v).replace(/[&<>"\x27]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\\"":"&quot;","\x27":"&#39;"}[c]})}'+
  'function fmt(n){return "R$ "+Number(n||0).toFixed(2).replace(".",",")}'+
  'function toast(msg){var t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");clearTimeout(window.__tt);window.__tt=setTimeout(function(){t.classList.remove("show")},2400)}'+
  'function count(){var s=0;for(var k in cart)s+=cart[k];return s}'+
  'function syncBadge(){var b=document.getElementById("cart-count");if(b)b.textContent=String(count())}'+
  'function closeDrawer(){document.getElementById("drawer-bg").classList.remove("open")}'+
  'function openDrawer(title,html){document.getElementById("drawer-title").textContent=title;document.getElementById("drawer-body").innerHTML=html;document.getElementById("drawer-bg").classList.add("open")}'+
  'function renderCart(){var keys=Object.keys(cart).filter(function(k){return cart[k]>0});var h="";var total=0;'+
  'if(!keys.length){openDrawer(IS_REST?"Seu pedido":"Sua sacola","<p style=\\"color:var(--muted);line-height:1.5\\">Nenhum item adicionado ainda. Escolha suas opções no catálogo.</p><button class=\\"btn-primary\\" style=\\"width:100%;margin-top:10px\\" onclick=\\"closeDrawer()\\">Explorar opções</button>");return}'+
  'keys.forEach(function(k){var it=ITEMS[Number(k)];var q=cart[k];var sub=it.price*q;total+=sub;h+="<div class=\\"cart-row\\"><div><strong>"+eh(it.name)+"</strong><small>"+fmt(it.price)+" cada</small></div><div class=\\"qty\\"><button data-q=\\"-1\\" data-k=\\""+k+"\\">−</button><span>"+q+"</span><button data-q=\\"1\\" data-k=\\""+k+"\\">+</button></div></div>"});'+
  'h+="<div class=\\"total-row\\"><span>Total</span><span>"+fmt(total)+"</span></div>";'+
  'h+="<div class=\\"field\\"><label>Seu nome</label><input id=\\"c-name\\" placeholder=\\"Ex.: Maria Silva\\"></div>";'+
  'h+="<div class=\\"field\\"><label>"+(IS_REST?"Endereço ou retirada":"Observação / CEP")+"</label><input id=\\"c-note\\" placeholder=\\""+(IS_REST?"Rua, número ou retirar no local":"Ex.: tamanho M, presente")+"\\"></div>";'+
  'h+="<button class=\\"btn-primary\\" style=\\"width:100%\\" id=\\"confirm-order\\">"+(IS_REST?"Confirmar pedido":"Finalizar pedido")+"</button>";'+
  'openDrawer(IS_REST?"Seu pedido":"Sua sacola",h);'+
  'document.querySelectorAll("[data-q]").forEach(function(btn){btn.onclick=function(){var k=btn.dataset.k;cart[k]=Math.max(0,(cart[k]||0)+Number(btn.dataset.q));if(!cart[k])delete cart[k];syncBadge();renderCart()}});'+
  'document.getElementById("confirm-order").onclick=function(){var nm=(document.getElementById("c-name").value||"Cliente").trim();cart={};syncBadge();closeDrawer();toast("Pedido enviado para "+nm+"! ("+BRAND+")")}}'+
  'function openContact(prefill){var h="<p style=\\"color:var(--muted);font-size:.9rem;margin-top:0\\">Envie uma mensagem para <strong>"+eh(BRAND)+"</strong> ("+eh(CONTACT)+").</p>"+'+
  '"<div class=\\"field\\"><label>Seu nome</label><input id=\\"m-name\\" placeholder=\\"Seu nome\\"></div>"+'+
  '"<div class=\\"field\\"><label>WhatsApp ou e-mail</label><input id=\\"m-contact\\" placeholder=\\"(11) 99999-0000\\"></div>"+'+
  '"<div class=\\"field\\"><label>Mensagem</label><textarea id=\\"m-msg\\" rows=\\"3\\" placeholder=\\"Conte o que você precisa\\">"+eh(prefill||"")+"</textarea></div>"+'+
  '"<button class=\\"btn-primary\\" style=\\"width:100%\\" id=\\"send-msg\\">Enviar mensagem</button>";'+
  'openDrawer("Contato · "+BRAND,h);'+
  'document.getElementById("send-msg").onclick=function(){closeDrawer();toast("Mensagem recebida por "+BRAND+"!")}}'+
  'function openDetail(it){openDrawer(it.name,"<img class=\\"detail-img\\" src=\\""+eh(it.img)+"\\" alt=\\"\\"><p style=\\"color:var(--muted);line-height:1.55\\">"+eh(it.desc)+"</p>"+(it.price>0?"<div class=\\"total-row\\"><span>Valor</span><span>"+fmt(it.price)+"</span></div>":"")+"<button class=\\"btn-primary\\" style=\\"width:100%\\" id=\\"dt-cta\\">"+(it.price>0?"Solicitar agora":"Falar sobre este projeto")+"</button>");'+
  'document.getElementById("dt-cta").onclick=function(){openContact("Tenho interesse em: "+it.name)}}'+
  'document.querySelectorAll("[data-item]").forEach(function(btn){btn.onclick=function(){var idx=Number(btn.dataset.item);var it=ITEMS[idx];if(HAS_CART){cart[idx]=(cart[idx]||0)+1;syncBadge();toast("Adicionado: "+it.name)}else{openDetail(it)}}});'+
  'document.getElementById("open-main-drawer").onclick=function(){if(HAS_CART)renderCart();else openContact("")};'+
  'document.getElementById("footer-cta").onclick=function(){if(HAS_CART){document.getElementById("catalogo").scrollIntoView({behavior:"smooth"})}else{openContact("")}};'+
  'document.querySelectorAll("[data-hero-cta]").forEach(function(b){b.onclick=function(){if(HAS_CART){document.getElementById("catalogo").scrollIntoView({behavior:"smooth"})}else{openContact("")}}});'+
  'document.getElementById("drawer-close").onclick=closeDrawer;'+
  'document.getElementById("drawer-bg").onclick=function(e){if(e.target===this)closeDrawer()};'+
  '<\/script></body></html>';
};
})();
