import { site } from '../data/site';
const free = site.freeExam;

export const pt = {
  lang: 'pt-PT', home: '/', other: { label: 'EN', name: 'English', lang: 'en' },
  title: 'Relóptica | Óptica em Loulé, Algarve, desde 1962',
  description: 'Óptica familiar em Loulé desde 1962. Exames visuais, óculos graduados e de sol, lentes de contacto e marcas como Ray-Ban, Prada, Gucci e Tom Ford.',
  skip: 'Saltar para o conteúdo', menu: 'Menu', mainNav: 'Navegação principal',
  nav: { collections: 'Óculos', brands: 'Marcas', services: 'Serviços', history: 'História', contact: 'Contactos' },
  book: free ? 'Marcar exame grátis' : 'Marcar exame visual', bookShort: 'Marcar', call: 'Ligar', quick: 'Contacto rápido',
  hero: { a: 'Ver bem,', b: 'há três gerações.', c: 'Óptica em Loulé, Algarve, desde 1962', sub: 'Exames visuais, óculos graduados e de sol e lentes de contacto, sempre com a mesma família ao balcão.', collections: 'Ver óculos' },
  hoursShort: 'Seg a Sex 9:00–18:30 · Sáb 9:00–13:00',
  brands: { title: 'As nossas marcas', eyewear: 'Armações e óculos de sol', lenses: 'Lentes graduadas e de contacto' },
  history: {
    title: 'Uma casa de família, na Rua 5 de Outubro',
    body: ['O que começou como uma óptica de bairro é hoje um dos nomes mais reconhecidos do Algarve nos cuidados de saúde visual. Continua a ser uma casa de família, agora na terceira geração, com os mesmos valores de confiança, responsabilidade e serviço personalizado.',
      'A nossa equipa combina tecnologia atual com um atendimento honesto e sem pressas em Optometria, Ortóptica e Contactologia.'],
    alt: ['Agenda de 1962 e cartão de visita original da óptica', 'Equipa da Relóptica na loja, a celebrar 60 anos'], caption: ['A agenda de 1962, o ano em que abrimos, e o cartão de visita original.', 'A equipa na loja, nos 60 anos da Relóptica.'],
  },
  collections: {
    title: 'Encontre o par perfeito', open: 'Ver marcas', close: 'Fechar',
    men: { name: 'Para ele', text: 'Do clássico ao contemporâneo, armações com carácter que o acompanham todos os dias.', alt: 'Homem com óculos de sol de aviador' },
    women: { name: 'Para ela', text: 'Elegância que fala por si. Sofisticação intemporal com carácter moderno.', alt: 'Mulher com óculos de sol pretos e casaco de pele vermelho' },
    kids: { name: 'Para crianças', text: 'Leves, resistentes e divertidos, feitos para a aventura sem descurar os cuidados visuais.', alt: 'Óculos redondos azuis com armação leve' },
  },
  services: {
    title: 'Serviço especializado, toque pessoal',
    items: [['Exame visual', 'Avaliação completa da visão por optometristas certificados, com tempo para esclarecer as suas dúvidas.'],
      ['Escolha de armações', 'Ajuda para encontrar armações adequadas ao seu rosto, ao seu dia a dia e à sua personalidade.'],
      ['Lentes de contacto', 'Lentes diárias, mensais e especiais, adaptadas com precisão e com acompanhamento.'],
      ['Substituição de lentes', 'Lentes Zeiss e Essilor para as armações que já tem ou para um novo par.']],
  },
  faq: { title: 'Perguntas frequentes', items: [
    ['Onde fica a Relóptica?', 'Na Rua 5 de Outubro, 7, 8100-683 Loulé, no Algarve.'],
    ['Qual é o horário?', 'De segunda a sexta das 9:00 às 18:30 e ao sábado das 9:00 às 13:00. Fechamos ao domingo.'],
    ['Como marco um exame visual?', `Preencha o pedido nesta página, ligue para o +351 289 462 437 ou envie mensagem por WhatsApp. As marcações são de manhã, entre as 9:00 e as 13:00, e confirmamos sempre a hora consigo.${free ? ' O exame visual é gratuito.' : ''}`],
    ['Que marcas têm?', 'Entre outras, Ray-Ban, Prada, Gucci, Dior, Tom Ford, Persol, Silhouette e Porsche Design. Nas lentes trabalhamos com Zeiss, Essilor, Bausch + Lomb e CooperVision.'],
    ['Podem trocar só as lentes dos meus óculos?', 'Sim. Colocamos lentes Zeiss e Essilor nas suas armações atuais.']] },
  insta: { view: 'Ver no Instagram', prev: 'Fotografias anteriores', next: 'Fotografias seguintes', list: 'Fotografias do Instagram' },
  form: {
    title: free ? 'Marque o seu exame visual grátis' : 'Marque o seu exame visual',
    intro: 'As marcações são sempre de manhã, entre as 9:00 e as 13:00. Diga-nos o dia que prefere e entramos em contacto para confirmar a hora.',
    first: 'Nome', last: 'Apelido', email: 'E-mail', phone: 'Telefone', date: 'Dia preferido', message: 'Mensagem', optional: '(opcional)',
    note: 'Não inclua informação clínica. Usamos os seus dados apenas para responder ao pedido.', privacy: 'Política de privacidade',
    direct: 'Prefere tratar já do assunto? Fale connosco:', submit: 'Pedir marcação', sending: 'A enviar…',
    errors: { required: 'Preencha este campo.', email: 'Introduza um e-mail válido.', date: 'Escolha um dia a partir de hoje.', sunday: 'Fechamos ao domingo. Escolha outro dia.' },
    okTitle: 'Pedido recebido', ok: 'Obrigado. Entraremos em contacto para confirmar a sua marcação.',
    fail: 'Não foi possível enviar o pedido. Ligue-nos ou envie-o por WhatsApp:', wa: 'Enviar por WhatsApp',
  },
  contact: { title: 'Encontre a Relóptica', address: 'Morada', phone: 'Telefone', email: 'E-mail', hours: 'Horário',
    hoursList: [['Segunda a sexta', '9:00–18:30'], ['Sábado', '9:00–13:00'], ['Domingo', 'Fechado']], phoneNote: 'Chamada para a rede fixa nacional', follow: 'Siga-nos',
    directions: 'Como chegar', map: 'Mostrar mapa', mapNote: 'O mapa é carregado a partir do Google, que pode utilizar cookies.', mapTitle: 'Mapa com a localização da Relóptica' },
  footer: { tag: 'Óptica em Loulé desde 1962', privacy: 'Privacidade', privacyHref: '/privacidade/', complaints: 'Livro de Reclamações' },
  received: '/pedido-recebido/', notFound: 'Página não encontrada',
};
export type Copy = typeof pt;
