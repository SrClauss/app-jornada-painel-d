export type DriverRole = 'MOTORISTA' | 'GESTOR' | 'ADMIN';
export type DriverStatus = 'ATIVO' | 'INATIVO';
export type JourneyStatus = 'ABERTA' | 'EM_ANDAMENTO' | 'EM_PAUSA' | 'ENCERRADA';
export type VehicleStatus = 'RODANDO' | 'MANUTENCAO' | 'INATIVO';
export type MaintenanceStatus = 'EM_ANDAMENTO' | 'CONCLUIDA';
export type PauseType = 'ALMOCO' | 'LANCHE' | 'DESCANSO' | 'ABASTECIMENTO' | 'OUTRO';
export type GoalType = 'FATURAMENTO_DIA' | 'KM_MES' | 'HORAS_MES';
export type GoalReference = 'GERAL' | 'MOTORISTA';

export interface Driver {
  id: string;
  name: string;
  email: string;
  cpf: string;
  phone: string;
  role: DriverRole;
  status: DriverStatus;
  level: number;
  avatar?: string;
  cnh: {
    number: string;
    expiration: string;
  };
  bankAccount: {
    bank: string;
    agency: string;
    account: string;
  };
  monthlyHours: number;
  weeklyBonus: number;
  monthlyBonus: number;
  hasJourneyToday: boolean;
}

export interface Vehicle {
  id: string;
  plate: string;
  brand: string;
  model: string;
  year: number;
  color: string;
  status: VehicleStatus;
  currentKm: number;
  nextIpva: string;
  nextRevision: number;
  image?: string;
}

export interface Journey {
  id: string;
  date: string;
  driverId: string;
  vehicleId: string;
  startTime: string;
  endTime?: string;
  status: JourneyStatus;
  kmInitial: number;
  kmFinal?: number;
  kmRidden: number;
  kmDead: number;
  revenueUber: number;
  revenue99: number;
  revenueOther: number;
  revenueTotal: number;
  hours: number;
  pauses: Pause[];
  refueling: Refueling[];
  incidents: Incident[];
  startLocation?: {
    lat: number;
    lng: number;
  };
  endLocation?: {
    lat: number;
    lng: number;
  };
}

export interface Pause {
  id: string;
  type: PauseType;
  startTime: string;
  endTime: string;
  durationMinutes: number;
}

export interface Refueling {
  id: string;
  time: string;
  km: number;
  gnv: number;
  gasoline: number;
  ethanol: number;
  total: number;
}

export interface Incident {
  id: string;
  type: string;
  time: string;
  description: string;
}

export interface GpsAlert {
  id: string;
  driverId: string;
  journeyId: string;
  lastLocation: string;
  stoppedMinutes: number;
  timestamp: string;
}

export interface Goal {
  id: string;
  type: GoalType;
  reference: GoalReference;
  driverId?: string;
  minValue: number;
  maxValue: number;
  bonusValue: number;
  active: boolean;
}

export interface Maintenance {
  id: string;
  vehicleId: string;
  driverId: string;
  entryDate: string;
  workshop: string;
  service: string;
  cost: number;
  status: MaintenanceStatus;
  km: number;
  nextRevisionKm: number;
}

export interface DashboardKPI {
  activeDrivers: number;
  totalKmToday: number;
  revenueToday: number;
  revenueYesterday: number;
  activeAlerts: number;
}

export interface RefuelingRecord {
  id: string;
  journeyId: string;
  driverId: string;
  vehicleId: string;
  date: string;
  time: string;
  km: number;
  gnv: number;
  gasoline: number;
  ethanol: number;
  total: number;
  station: string;
  receipt?: string;
}

export interface Report {
  id: string;
  type: 'COMPARATIVO' | 'DESEMPENHO' | 'FINANCEIRO';
  month: string;
  driverId?: string;
  kmDeclared: number;
  km99: number;
  kmDelta: number;
  revenueDeclared: number;
  revenuePlatforms: number;
  revenueDelta: number;
  hasInconsistency: boolean;
}

export interface PerformanceMetrics {
  driverId: string;
  hours: number;
  km: number;
  revenue: number;
  punctuality: number;
  incidents: number;
  score: number;
  rank: number;
}

export interface AppSettings {
  companyName: string;
  companyLogo?: string;
  monthlyHoursGoal: number;
  weeklyHoursGoal: number;
  dailyHoursGoal: number;
  alertThresholds: {
    gpsInactivityMinutes: number;
    cnhExpirationDays: number;
    ipvaExpirationDays: number;
    revisionKmWarning: number;
  };
  notifications: {
    email: boolean;
    sms: boolean;
    push: boolean;
  };
  csvFormat: {
    separator: string;
    encoding: string;
  };
}
