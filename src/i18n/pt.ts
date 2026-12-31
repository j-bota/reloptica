import { site } from '../data/site';
const free = site.freeExam;

export const pt = {
  lang: 'pt-PT', home: '/', other: { label: 'EN', name: 'English', lang: 'en' },
  title: 'Relóptica | Óptica em Loulé, Algarve, desde 1962',
  description: 'Óptica familiar em Loulé desde 1962. Exames visuais, óculos graduados e de sol, lentes de contacto e marcas como Ray-Ban, Prada, Gucci e Tom Ford.',
  skip: 'Saltar para o conteúdo', menu: 'Menu', mainNav: 'Navegação principal',
  nav: { collections: 'Óculos', brands: 'Marcas', services: 'Serviços', history: 'História', contact: 'Contactos' },
  book: free ? 'Marcar exame grátis' : 'Marcar exame visual', call: 'Ligar', quick: 'Contacto rápido',
  hero: { kicker: 'Óptica em Loulé, Algarve', a: 'Eleve', b: 'a sua visão', sub: 'Óculos icónicos das melhores marcas do mundo e cuidados visuais em família desde 1962.', collections: 'Ver coleções' },
  hoursShort: 'Seg a Sex 9:00–18:30 · Sáb 9:00–13:00',
  brands: { title: 'As nossas marcas', eyewear: 'Armações e óculos de sol', lenses: 'Lentes graduadas e de contacto' },
  history: {
    kicker: 'A nossa história', a: 'Três gerações de', b: 'visão e confiança', lead: 'Valores familiares. Laços para a vida.',
    body: ['O que começou como uma óptica de bairro é hoje um dos nomes mais reconhecidos do Algarve nos cuidados de saúde visual. Continua a ser uma casa de família, agora na terceira geração, com os mesmos valores de confiança, responsabilidade e serviço personalizado.',
      'A nossa equipa combina tecnologia atual com um atendimento honesto e sem pressas em Optometria, Ortóptica e Contactologia.'],
    stats: [['1962', 'Ano de fundação'], ['3.ª', 'Geração da família'], ['26', 'Marcas na loja']],
    alt: ['Agenda de 1962 e cartão de visita original da óptica', 'Equipa da Relóptica na loja, a celebrar 60 anos'], caption: 'Fundada a 12 de maio de 1962, em Loulé',
  },
  collections: {
    kicker: 'Escolha o seu estilo', title: 'Encontre o par perfeito', open: 'Ver marcas', close: 'Fechar',
    men: { name: 'Para ele', text: 'Do clássico ao contemporâneo, armações com carácter que o acompanham todos os dias.', alt: 'Homem com óculos de sol de aviador' },
    women: { name: 'Para ela', text: 'Elegância que fala por si. Sofisticação intemporal com carácter moderno.', alt: 'Mulher com óculos de sol pretos e casaco de pele vermelho' },
    kids: { name: 'Para crianças', text: 'Leves, resistentes e divertidos, feitos para a aventura sem descurar os cuidados visuais.', alt: 'Óculos redondos azuis com armação leve' },
  },
  services: {
    kicker: 'O que fazemos', title: 'Serviço especializado, toque pessoal',
    items: [['Exame visual', 'Avaliação completa da visão por optometristas certificados, com tempo para esclarecer as suas dúvidas.'],
      ['Escolha de armações', 'Ajuda para encontrar armações adequadas ao seu rosto, ao seu dia a dia e à sua personalidade.'],
      ['Lentes de contacto', 'Lentes diárias, mensais e especiais, adaptadas com precisão e com acompanhamento.'],
      ['Substituição de lentes', 'Lentes Zeiss e Essilor para as armações que já tem ou para um novo par.']],
  },
  faq: { title: 'Perguntas frequentes', items: [
    ['Onde fica a Relóptica?', 'Na Rua 5 de Outubro, 7, 8100-683 Loulé, no Algarve.'],
    ['Qual é o horário?', 'De segunda a sexta das 9:00 às 18:30 e ao sábado das 9:00 às 13:00. Fechamos ao domingo.'],
    ['Como marco um exame visual?', `Preencha o pedido nesta página, ligue para o +351 289 462 437 ou envie mensagem por WhatsApp. Confirmamos sempre a hora consigo.${free ? ' O exame visual é gratuito.' : ''}`],
    ['Que marcas têm?', 'Entre outras, Ray-Ban, Prada, Gucci, Dior, Tom Ford, Persol, Silhouette e Porsche Design. Nas lentes trabalhamos com Zeiss, Essilor, Bausch + Lomb e CooperVision.'],
    ['Podem trocar só as lentes dos meus óculos?', 'Sim. Colocamos lentes Zeiss e Essilor nas suas armações atuais.']] },
  insta: { kicker: 'Siga a nossa história', view: 'Ver no Instagram', prev: 'Fotografias anteriores', next: 'Fotografias seguintes', list: 'Fotografias do Instagram' },
  form: {
    kicker: 'Agendar visita', title: free ? 'Marque o seu exame visual grátis' : 'Marque o seu exame visual',
    intro: 'Diga-nos quando lhe dá jeito. Entramos em contacto para confirmar a hora.',
    first: 'Nome', last: 'Apelido', email: 'E-mail', phone: 'Telefone', date: 'Dia preferido', time: 'Período preferido', message: 'Mensagem', optional: '(opcional)',
    times: [['', 'Sem preferência'], ['morning', 'Manhã (9:00–13:00)'], ['afternoon', 'Tarde (13:00–18:30)']],
    note: 'Não inclua informação clínica. Usamos os seus dados apenas para responder ao pedido.', privacy: 'Política de privacidade',
    submit: 'Pedir marcação', sending: 'A enviar…',
    errors: { required: 'Preencha este campo.', email: 'Introduza um e-mail válido.', date: 'Escolha um dia a partir de hoje.', sunday: 'Fechamos ao domingo. Escolha outro dia.', saturday: 'Ao sábado só abrimos de manhã.' },
    okTitle: 'Pedido recebido', ok: 'Obrigado. Entraremos em contacto para confirmar a sua marcação.',
    fail: 'Não foi possível enviar o pedido. Ligue-nos ou envie-o por WhatsApp:', wa: 'Enviar por WhatsApp',
  },
  contact: { kicker: 'Visite-nos', title: 'Encontre a Relóptica', address: 'Morada', phone: 'Telefone', email: 'E-mail', hours: 'Horário',
    hoursList: [['Segunda a sexta', '9:00–18:30'], ['Sábado', '9:00–13:00'], ['Domingo', 'Fechado']], phoneNote: 'Chamada para a rede fixa nacional', follow: 'Siga-nos',
    directions: 'Como chegar', map: 'Mostrar mapa', mapNote: 'O mapa é carregado a partir do Google, que pode utilizar cookies.', mapTitle: 'Mapa com a localização da Relóptica' },
  footer: { tag: 'Óptica em Loulé desde 1962', privacy: 'Privacidade', privacyHref: '/privacidade/', complaints: 'Livro de Reclamações' },
  received: '/pedido-recebido/', notFound: 'Página não encontrada',
};
export type Copy = typeof pt;
