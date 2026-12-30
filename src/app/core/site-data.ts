import {
  ArchiveEdition,
  AssociationEvent,
  GalleryImage,
  Milestone,
  NavLink,
  PendingItem,
  Pillar,
  SponsorGroup,
} from './models';

export const BYONRITMOS_LOGO_URL =
  'images/logo-byonritmos.jpg';

export const NAV_LINKS: NavLink[] = [
  { path: '/', label: 'Início' },
  { path: '/agenda', label: 'Agenda' },
  { path: '/associacao', label: 'Associação' },
  { path: '/arquivo', label: 'Arquivo' },
  { path: '/contactos', label: 'Contactos' },
];

export const PILLARS: Pillar[] = [
  {
    title: 'Música',
    text: 'Concertos de diferentes estilos, do folk à música eletrónica.',
    icon: 'note',
  },
  {
    title: 'Dança',
    text: 'Dança e atividades participativas para várias idades.',
    icon: 'dance',
  },
  {
    title: 'Sustentabilidade',
    text: 'Oficinas e sensibilização ligadas à natureza, ecologia e diversidade.',
    icon: 'leaf',
  },
  {
    title: 'Comunidade',
    text: 'Criação artística, artesanato e gastronomia, com espaço para artistas locais.',
    icon: 'people',
  },
];

export const MILESTONES: Milestone[] = [
  {
    year: 2011,
    title: 'Edição na praia fluvial da Fraga',
    place: 'Praia fluvial da Fraga, Ovil',
    description:
      'Música, dança, oficinas, passeios pedestres, pintura coletiva, exposição de artistas (o espaço ByonArtes), artesanato e gastronomia. A notícia refere campismo gratuito.',
    source: { name: 'Tâmega e Sousa', domain: 'tamegasousa.pt' },
  },
  {
    year: 2018,
    title: '13.ª edição na Casa de Chavães',
    place: 'Casa de Chavães',
    description:
      'Concertos, oficinas de sustentabilidade, dança e atividades para várias idades. O cartaz juntou folk e música eletrónica.',
    source: { name: 'Coolture', domain: 'coolture.pt' },
  },
  {
    year: 2019,
    title: 'Entrada livre e novo espaço',
    place: 'Junto à Feira do Tijelinho, Baião',
    description:
      'Anunciado com entrada livre, num novo local mais próximo do centro de Baião, e com atividades ligadas à sustentabilidade, ecologia e diversidade.',
    source: { name: 'Tâmega e Sousa', domain: 'tamegasousa.pt' },
  },
  {
    year: 2024,
    title: 'Semana da Juventude',
    description:
      'O Município de Baião registou o Byonritmos como parte da Semana da Juventude, descrevendo-o como uma programação de performances artísticas e culturais.',
    source: { name: 'Município de Baião', domain: 'cm-baiao.pt' },
  },
  {
    year: 2025,
    title: 'Missão Sustentável',
    place: 'Loivos do Monte',
    description:
      'A associação participou na iniciativa “Missão Sustentável”, com jogos, dança e atividades de sensibilização ambiental.',
    caveat:
      'Esta atividade mostra trabalho da associação, mas não confirma, por si só, que tenha havido uma edição do festival nesse ano.',
    source: { name: 'Nosso Território', domain: 'nossoterritorio.pt' },
  },
  {
    year: 2026,
    title: 'Festival não se realizou',
    description:
      'Segundo uma notícia de 27 de maio de 2026, o festival não se realizou. A associação terá apontado dificuldades de comunicação que impediram a preparação atempada; o Município manifestou abertura para refletir sobre uma possível retoma noutros moldes.',
    source: { name: 'Nosso Território', domain: 'nossoterritorio.pt' },
  },
];

/**
 * Próximos eventos da associação (festival, acampamentos, oficinas...).
 * Basta acrescentar um objeto aqui para aparecer no Início, na Agenda e no contador.
 * Os eventos passados saem automaticamente da lista de "próximos".
 *
 * Exemplo:
 * {
 *   id: 'acampamento-2027',
 *   title: 'Acampamento Byonritmos',
 *   startDate: '2027-08-06',
 *   endDate: '2027-08-07',
 *   place: 'Baião',
 *   category: 'acampamento',
 *   summary: 'Dois dias de acampamento com atividades na natureza.',
 *   image: 'images/cartaz-acampamento.jpg',
 *   registrationOpen: true,
 *   registrationUrl: 'https://...',
 * }
 */
export const EVENTS: AssociationEvent[] = [];

/**
 * Email da associação para receber pedidos de alerta de novos eventos.
 * Enquanto vazio, o formulário mostra que os alertas estão em preparação.
 * Pode ser substituído por um serviço de newsletter (ex.: endpoint de formulário).
 */
export const NOTIFY_EMAIL = '';

/**
 * Contactos públicos da associação. Preencher após confirmação.
 * Campos vazios não são mostrados no site.
 */
export const CONTACTS = {
  email: '',
  phone: '',
  // Endereços lidos no rodapé do cartaz de 2018; confirmar com a associação.
  instagram: 'https://www.instagram.com/byonritmos/',
  facebook: 'https://www.facebook.com/byonritmos',
};

export const ARCHIVE: ArchiveEdition[] = [
  {
    year: 2019,
    label: 'Edição de 2019',
    place: 'Junto à Feira do Tijelinho, Baião',
    highlights: ['Entrada livre', 'Sustentabilidade, ecologia e diversidade'],
    note: 'Local anunciado na altura; não é indicação de futuras edições.',
    images: ['images/danca-publicada-2019.jpg'],
  },
  {
    year: 2018,
    label: '13.ª edição',
    place: 'Casa de Chavães',
    highlights: [
      'Andarilhos',
      'Projecto Bug',
      'Luca Argel',
      'Zulu Zulu',
      'Octa Push',
      'TURFU',
      'Oficinas de sustentabilidade e dança',
    ],
    note: 'Registo histórico do cartaz. Não é indicação de futuras atuações.',
    images: ['images/cartaz-2018.jpg'],
  },
  {
    year: 2017,
    label: 'Edição de 2017',
    place: 'Casa de Chavães',
    highlights: ['Toques de Caramulo', 'Nação Vira-Lata', 'Fogo-Fogo', 'Omiri', 'Palco Eira e Palco Principal'],
    note: 'Registo histórico do cartaz (19 a 22 de julho de 2017).',
    images: ['images/cartaz-2017.jpg', 'images/concerto-publicada-2017.jpg'],
  },
  {
    year: 2011,
    label: 'Edição de 2011',
    place: 'Praia fluvial da Fraga, Ovil',
    highlights: [
      'Música e dança',
      'Passeios pedestres e pintura coletiva',
      'Exposição de artistas (ByonArtes)',
      'Artesanato e gastronomia',
      'Campismo gratuito',
    ],
  },
];

export const GALLERY: GalleryImage[] = [
  {
    src: 'images/cartaz-acampamento.jpg',
    alt: 'Cartaz Acampamento Byonritmos, 6 e 7 de agosto, inscrições abertas',
    caption: 'Cartaz “Acampamento”, 6 e 7 de agosto. Ano a confirmar.',
    kind: 'cartaz',
    credit: 'Associação Byonritmos.',
    width: 447,
    height: 447,
  },
  {
    src: 'images/danca-publicada-2019.jpg',
    alt: 'Adultos e crianças a dançar numa atividade do Byonritmos',
    caption: 'Dança para todas as idades. Imagem publicada em agosto de 2019.',
    kind: 'foto',
    credit: 'Via tamegasousa.pt. Autor a confirmar.',
    width: 1500,
    height: 923,
  },
  {
    src: 'images/concerto-publicada-2017.jpg',
    alt: 'Público em frente ao palco durante um concerto noturno',
    caption: 'Concerto noturno. Imagem publicada em julho de 2017.',
    kind: 'foto',
    credit: 'Via tamegasousa.pt. Autor a confirmar.',
    width: 1600,
    height: 900,
  },
  {
    src: 'images/publico-publicada-2014.jpg',
    alt: 'Público a cantar e a dançar durante um concerto',
    caption: 'Público num concerto. Imagem publicada em agosto de 2014.',
    kind: 'foto',
    credit: 'Via tamegasousa.pt. Autor a confirmar.',
    width: 1253,
    height: 768,
  },
  {
    src: 'images/cartaz-2018.jpg',
    alt: 'Cartaz do Byonritmos 2018, 7 a 9 de agosto, Casa de Chavães',
    caption: 'Cartaz de 2018, 13.ª edição, Casa de Chavães.',
    kind: 'cartaz',
    credit: 'Via coolture.pt.',
    width: 340,
    height: 493,
  },
  {
    src: 'images/cartaz-2017.jpg',
    alt: 'Cartaz do Byonritmos 2017, 19 a 22 de julho, Casa de Chavães',
    caption: 'Cartaz de 2017, Casa de Chavães.',
    kind: 'cartaz',
    credit: 'Via coolture.pt.',
    width: 340,
    height: 493,
  },
];

const logo = (file: string) => `images/logos/${file}`;

/** Lista base de organização, apoios e parceiros. */
export const SPONSOR_GROUPS: SponsorGroup[] = [
  {
    title: 'Organização',
    sponsors: [{ name: 'Associação Byonritmos', logo: BYONRITMOS_LOGO_URL }],
  },
  {
    title: 'Apoio',
    sponsors: [
      { name: 'Município de Baião', logo: logo('baiao1.png') },
      { name: 'União de Freguesias de Ancede e Ribadouro', logo: logo('ancede-e-ribadouro.png') },
      { name: 'União de Freguesias de Campelo e Ovil', logo: logo('campelo-ovil.jpg') },
      { name: 'Freguesia de Santa Marinha do Zêzere', logo: logo('smarinhazezere.jpg') },
      { name: 'Freguesia de Gôve', logo: logo('gove.jpg') },
      { name: 'Bombeiros Voluntários de Baião', logo: logo('bvbaiao.jpg') },
      { name: 'Santa Casa da Misericórdia de Baião', logo: logo('scmb.png') },
      { name: 'Associação Empresarial de Baião', logo: logo('aeb.png') },
    ],
  },
  {
    title: 'Parceiros',
    sponsors: [
      { name: 'Restaurante Fonte Nova', logo: logo('restaurante-fonte-nova.jpg') },
      { name: 'Residencial Borges', logo: logo('residencial-borges.png') },
      { name: 'Restaurante Primavera', logo: logo('restaurante_primavera.jpg') },
      { name: 'Lura', logo: logo('lura.png') },
      { name: "A Casa", logo: logo('acasa_logo.png') },
      { name: 'Lareira', logo: logo('lareira_logo.png') },
      { name: 'Canastra Doce', logo: logo('canastra_doce_logo.jpg') },
      { name: 'Papelaria Sandra', logo: logo('papelaria_sandra_logo.jpg') },
      { name: 'iMais', logo: logo('imais_logo.jpg') },
      { name: 'Entre Margens', logo: logo('entre_margens.jpg') },
      { name: 'Moninho Vinhos', logo: logo('moninho_vinhos_logo.png') },
      { name: 'Casa das Hortas', logo: logo('casadashortas_logo.png') },
      { name: 'Pepsi', logo: logo('pepsi_logo.png') },
      { name: 'Sagres', logo: logo('sagres_logo.jpg') },
      { name: 'Solimenta', logo: logo('solimenta_logo.png') },
      { name: "William Lawson's", logo: logo('william_lawson_logo.png') },
      { name: 'Miss', logo: logo('miss_logo.jpg') },
      { name: 'Licor Nacional', logo: logo('licor_nacional_logo.png') },
    ],
  },
];

/** Informação a obter diretamente da Associação Byonritmos antes do lançamento. */
export const PENDING_CONFIRMATION: PendingItem[] = [
  { title: 'Eventos regulares', description: 'Que tipos de eventos a associação promove além do festival (acampamentos, oficinas, outros).' },
  { title: 'Próxima edição', description: 'Estado e calendário de uma eventual próxima edição.' },
  { title: 'Texto oficial', description: 'Missão, história e valores.' },
  { title: 'Contactos públicos', description: 'Nome e contactos públicos da organização.' },
  {
    title: 'Identidade visual',
    description: 'Logótipo oficial e autorização para usar fotografias e vídeos.',
  },
  {
    title: 'Detalhes da edição',
    description: 'Programa, recinto, bilhetes, campismo e acessibilidade, se houver edição anunciada.',
  },
  { title: 'Presença online', description: 'Redes sociais oficiais e eventual domínio existente.' },
];
