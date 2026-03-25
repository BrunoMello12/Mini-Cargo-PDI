export type TripStatus = 'Em rota' | 'Aguardando carga' | 'Concluida';
export type StopStatus = 'done' | 'current' | 'upcoming';

export interface TripStop {
  id: string;
  label: string;
  time: string;
  city: string;
  status: StopStatus;
}

export interface Trip {
  id: string;
  code: string;
  origin: string;
  destination: string;
  driver: string;
  cargo: string;
  status: TripStatus;
  eta: string;
  distanceKm: number;
  value: string;
  plate: string;
  progress: number;
  stops: TripStop[];
}

export interface ChecklistItem {
  id: string;
  title: string;
  detail: string;
  category: string;
  done: boolean;
}

export interface InsightCard {
  id: string;
  label: string;
  value: string;
  note: string;
}
