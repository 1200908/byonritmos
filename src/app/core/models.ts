export interface Milestone {
  year: number;
  title: string;
  description: string;
  place?: string;
  /** Indica que o facto não confirma, por si só, uma edição do festival. */
  caveat?: string;
  source: SourceRef;
}

export interface SourceRef {
  name: string;
  /** Domínio da fonte; sem ligação direta até validação. */
  domain: string;
}

export interface Pillar {
  title: string;
  text: string;
  icon: 'note' | 'dance' | 'leaf' | 'people';
}

export interface ArchiveEdition {
  year: number;
  label: string;
  place: string;
  highlights: string[];
  note?: string;
  /** Parceiros desta edição (organização, apoio, parceiros). */
  sponsors?: SponsorGroup[];
  /** Imagens da galeria (src) associadas a esta edição. */
  images?: string[];
}

export interface PendingItem {
  title: string;
  description: string;
}

export interface NewsItem {
  id: string;
  date: string;
  title: string;
  summary: string;
  source: SourceRef;
  /** Ligação para a notícia original. */
  url: string;
  /** Capa guardada localmente para o site não depender da fonte externa. */
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  kind: 'foto' | 'cartaz';
  /** Origem da imagem; autoria da fotografia a confirmar. */
  credit: string;
  width: number;
  height: number;
}

export interface Sponsor {
  name: string;
  logo: string;
}

export interface SponsorGroup {
  title: string;
  sponsors: Sponsor[];
}

export interface AssociationEvent {
  id: string;
  title: string;
  /** Data de início em ISO (AAAA-MM-DD). */
  startDate: string;
  endDate?: string;
  time?: string;
  place: string;
  category: 'festival' | 'acampamento' | 'oficina' | 'concerto' | 'comunidade';
  summary: string;
  image?: string;
  /** Ligação externa para inscrição ou bilhetes. */
  registrationUrl?: string;
  registrationOpen?: boolean;
  free?: boolean;
}

export interface NavLink {
  path: string;
  label: string;
}
