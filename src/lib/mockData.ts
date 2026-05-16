import type { Driver, Vehicle, Journey, GpsAlert, Goal, Maintenance } from './types';

export const mockDrivers: Driver[] = [
  {
    id: '1',
    name: 'João Silva',
    email: 'joao.silva@example.com',
    cpf: '123.456.789-00',
    phone: '(11) 98765-4321',
    role: 'MOTORISTA',
    status: 'ATIVO',
    level: 3,
    cnh: {
      number: '12345678900',
      expiration: '2025-08-15',
    },
    bankAccount: {
      bank: 'Banco do Brasil',
      agency: '1234-5',
      account: '12345-6',
    },
    monthlyHours: 184,
    weeklyBonus: 250,
    monthlyBonus: 820,
    hasJourneyToday: true,
  },
  {
    id: '2',
    name: 'Carlos Pereira',
    email: 'carlos.pereira@example.com',
    cpf: '987.654.321-00',
    phone: '(11) 91234-5678',
    role: 'MOTORISTA',
    status: 'ATIVO',
    level: 5,
    cnh: {
      number: '98765432100',
      expiration: '2024-12-20',
    },
    bankAccount: {
      bank: 'Itaú',
      agency: '5678-9',
      account: '98765-4',
    },
    monthlyHours: 196,
    weeklyBonus: 320,
    monthlyBonus: 1150,
    hasJourneyToday: true,
  },
  {
    id: '3',
    name: 'Ana Lima',
    email: 'ana.lima@example.com',
    cpf: '456.789.123-00',
    phone: '(11) 99876-5432',
    role: 'MOTORISTA',
    status: 'ATIVO',
    level: 2,
    cnh: {
      number: '45678912300',
      expiration: '2026-03-10',
    },
    bankAccount: {
      bank: 'Caixa Econômica',
      agency: '9876-5',
      account: '54321-0',
    },
    monthlyHours: 172,
    weeklyBonus: 180,
    monthlyBonus: 640,
    hasJourneyToday: true,
  },
];

export const mockVehicles: Vehicle[] = [
  {
    id: '1',
    plate: 'TST1A23',
    brand: 'Hyundai',
    model: 'HB20',
    year: 2020,
    color: 'Branco',
    status: 'RODANDO',
    currentKm: 87450,
    nextIpva: '2025-03-01',
    nextRevision: 90000,
  },
  {
    id: '2',
    plate: 'BRA2C34',
    brand: 'Chevrolet',
    model: 'Onix',
    year: 2021,
    color: 'Prata',
    status: 'RODANDO',
    currentKm: 62300,
    nextIpva: '2025-04-15',
    nextRevision: 70000,
  },
  {
    id: '3',
    plate: 'XYZ9D99',
    brand: 'Volkswagen',
    model: 'Polo',
    year: 2019,
    color: 'Preto',
    status: 'MANUTENCAO',
    currentKm: 105800,
    nextIpva: '2025-02-20',
    nextRevision: 110000,
  },
];

export const mockJourneys: Journey[] = [
  {
    id: '1',
    date: '2026-05-16',
    driverId: '1',
    vehicleId: '1',
    startTime: '07:30',
    endTime: '17:45',
    status: 'ENCERRADA',
    kmInitial: 87120,
    kmFinal: 87298,
    kmRidden: 178,
    kmDead: 12,
    revenueUber: 185.50,
    revenue99: 98.20,
    revenueOther: 15.00,
    revenueTotal: 298.70,
    hours: 10.25,
    pauses: [
      {
        id: '1',
        type: 'ALMOCO',
        startTime: '12:00',
        endTime: '13:00',
        durationMinutes: 60,
      },
      {
        id: '2',
        type: 'LANCHE',
        startTime: '16:00',
        endTime: '16:15',
        durationMinutes: 15,
      },
    ],
    refueling: [
      {
        id: '1',
        time: '14:30',
        km: 87210,
        gnv: 85.00,
        gasoline: 0,
        ethanol: 0,
        total: 85.00,
      },
    ],
    incidents: [],
    startLocation: { lat: -23.5505, lng: -46.6333 },
    endLocation: { lat: -23.5629, lng: -46.6544 },
  },
  {
    id: '2',
    date: '2026-05-16',
    driverId: '2',
    vehicleId: '2',
    startTime: '06:00',
    endTime: '16:30',
    status: 'ENCERRADA',
    kmInitial: 62150,
    kmFinal: 62310,
    kmRidden: 160,
    kmDead: 8,
    revenueUber: 210.80,
    revenue99: 112.40,
    revenueOther: 0,
    revenueTotal: 323.20,
    hours: 10.5,
    pauses: [
      {
        id: '3',
        type: 'ALMOCO',
        startTime: '12:30',
        endTime: '13:15',
        durationMinutes: 45,
      },
    ],
    refueling: [
      {
        id: '2',
        time: '10:00',
        km: 62200,
        gnv: 90.00,
        gasoline: 0,
        ethanol: 0,
        total: 90.00,
      },
    ],
    incidents: [],
    startLocation: { lat: -23.5489, lng: -46.6388 },
    endLocation: { lat: -23.5577, lng: -46.6611 },
  },
  {
    id: '3',
    date: '2026-05-16',
    driverId: '3',
    vehicleId: '3',
    startTime: '08:00',
    status: 'ABERTA',
    kmInitial: 105700,
    kmRidden: 95,
    kmDead: 5,
    revenueUber: 142.30,
    revenue99: 67.80,
    revenueOther: 0,
    revenueTotal: 210.10,
    hours: 6.5,
    pauses: [
      {
        id: '4',
        type: 'LANCHE',
        startTime: '10:30',
        endTime: '10:45',
        durationMinutes: 15,
      },
    ],
    refueling: [],
    incidents: [],
    startLocation: { lat: -23.5617, lng: -46.6556 },
  },
];

export const mockGpsAlerts: GpsAlert[] = [
  {
    id: '1',
    driverId: '3',
    journeyId: '3',
    lastLocation: 'Av. Paulista, 1000',
    stoppedMinutes: 22,
    timestamp: '2026-05-16T14:30:00',
  },
];

export const mockGoals: Goal[] = [
  {
    id: '1',
    type: 'FATURAMENTO_DIA',
    reference: 'GERAL',
    minValue: 250,
    maxValue: 350,
    bonusValue: 50,
    active: true,
  },
  {
    id: '2',
    type: 'KM_MES',
    reference: 'GERAL',
    minValue: 3000,
    maxValue: 4000,
    bonusValue: 200,
    active: true,
  },
  {
    id: '3',
    type: 'HORAS_MES',
    reference: 'MOTORISTA',
    driverId: '1',
    minValue: 220,
    maxValue: 240,
    bonusValue: 300,
    active: true,
  },
  {
    id: '4',
    type: 'FATURAMENTO_DIA',
    reference: 'MOTORISTA',
    driverId: '2',
    minValue: 300,
    maxValue: 400,
    bonusValue: 100,
    active: true,
  },
];

export const mockMaintenance: Maintenance[] = [
  {
    id: '1',
    vehicleId: '3',
    driverId: '3',
    entryDate: '2026-05-15',
    workshop: 'Auto Mecânica Silva',
    service: 'Troca de freios e alinhamento',
    cost: 850.00,
    status: 'EM_ANDAMENTO',
    km: 105800,
    nextRevisionKm: 110000,
  },
  {
    id: '2',
    vehicleId: '1',
    driverId: '1',
    entryDate: '2026-05-10',
    workshop: 'Oficina Rápida',
    service: 'Troca de óleo e filtros',
    cost: 320.00,
    status: 'CONCLUIDA',
    km: 87000,
    nextRevisionKm: 90000,
  },
];

export function getDriverName(id: string): string {
  return mockDrivers.find(d => d.id === id)?.name || 'Desconhecido';
}

export function getVehiclePlate(id: string): string {
  return mockVehicles.find(v => v.id === id)?.plate || 'N/A';
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('pt-BR');
}

export function formatDateTime(datetime: string): string {
  return new Date(datetime).toLocaleString('pt-BR');
}
