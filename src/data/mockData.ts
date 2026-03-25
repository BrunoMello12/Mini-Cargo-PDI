import { ChecklistItem, InsightCard, Trip } from '../types';

export const summaryCards: InsightCard[] = [
  {
    id: 'saldo',
    label: 'Saldo da semana',
    value: 'R$ 8.420',
    note: '+12% contra a semana passada',
  },
  {
    id: 'rotas',
    label: 'Rotas ativas',
    value: '03',
    note: '2 viagens em andamento agora',
  },
  {
    id: 'prazo',
    label: 'Entregas no prazo',
    value: '96%',
    note: 'Meta do estudo: acima de 93%',
  },
];

export const trips: Trip[] = [
  {
    id: 'trip-101',
    code: 'MC-101',
    origin: 'Chapeco, SC',
    destination: 'Curitiba, PR',
    driver: 'Bruno Mello',
    cargo: 'Carga fracionada de varejo',
    status: 'Em rota',
    eta: 'Hoje, 18:40',
    distanceKm: 312,
    value: 'R$ 2.650',
    plate: 'QWE-4D21',
    progress: 72,
    stops: [
      { id: 's1', label: 'Coleta confirmada', time: '07:10', city: 'Chapeco', status: 'done' },
      { id: 's2', label: 'Parada de conferencia', time: '11:30', city: 'Ponte Serrada', status: 'done' },
      { id: 's3', label: 'Janela de descarga', time: '18:40', city: 'Curitiba', status: 'current' },
    ],
  },
  {
    id: 'trip-204',
    code: 'MC-204',
    origin: 'Joacaba, SC',
    destination: 'Itajai, SC',
    driver: 'Camila Souza',
    cargo: 'Suprimentos para distribuicao',
    status: 'Aguardando carga',
    eta: 'Amanha, 09:15',
    distanceKm: 198,
    value: 'R$ 1.480',
    plate: 'TRK-9B18',
    progress: 18,
    stops: [
      { id: 's1', label: 'Checklist do veiculo', time: '06:50', city: 'Joacaba', status: 'done' },
      { id: 's2', label: 'Carga no CD', time: '07:30', city: 'Joacaba', status: 'current' },
      { id: 's3', label: 'Descarga prevista', time: '09:15', city: 'Itajai', status: 'upcoming' },
    ],
  },
  {
    id: 'trip-305',
    code: 'MC-305',
    origin: 'Lages, SC',
    destination: 'Porto Alegre, RS',
    driver: 'Diego Pereira',
    cargo: 'Carga seca para operacao regional',
    status: 'Concluida',
    eta: 'Ontem, 16:20',
    distanceKm: 0,
    value: 'R$ 3.120',
    plate: 'NDD-2C90',
    progress: 100,
    stops: [
      { id: 's1', label: 'Saida autorizada', time: '06:40', city: 'Lages', status: 'done' },
      { id: 's2', label: 'Entrega no hub', time: '12:30', city: 'Vacaria', status: 'done' },
      { id: 's3', label: 'Entrega finalizada', time: '16:20', city: 'Porto Alegre', status: 'done' },
    ],
  },
];

export const checklistItems: ChecklistItem[] = [
  {
    id: 'cl-1',
    title: 'Conferir pneus e iluminacao',
    detail: 'Validar condicao visual antes da saida do patio.',
    category: 'Veiculo',
    done: true,
  },
  {
    id: 'cl-2',
    title: 'Checar documentacao da carga',
    detail: 'Garantir nota, romaneio e contato do destinatario.',
    category: 'Documentos',
    done: true,
  },
  {
    id: 'cl-3',
    title: 'Registrar foto da lacracao',
    detail: 'Passo pensado para mostrar fluxo mobile de campo.',
    category: 'Operacao',
    done: false,
  },
  {
    id: 'cl-4',
    title: 'Confirmar rota principal e rota reserva',
    detail: 'Ajustar rota pensando em pedagio e janela de entrega.',
    category: 'Planejamento',
    done: false,
  },
];

export const studyHighlights = [
  'Projeto separado do app corporativo, usando o cargo mobile apenas como referencia de dominio e visual.',
  'Fluxo completo com login mockado, dashboard, viagens, detalhe operacional e checklist interativo.',
  'Dados locais para facilitar demonstracao offline no celular e deixar o estudo simples de manter.',
  'Base preparada para gerar APK Android com React Native CLI.',
];
