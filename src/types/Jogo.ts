export interface Jogo {
  id: number;
  titulo: string;
  genero: string;
  lancamento: number;
  capaUrl: string;
}

export type NewJogo = Omit<Jogo, 'id'>;