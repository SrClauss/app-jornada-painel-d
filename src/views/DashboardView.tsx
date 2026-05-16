import { KPICard } from '@/components/KPICard';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Users, Car, CurrencyDollar, Warning } from '@phosphor-icons/react';
import { mockDrivers, mockJourneys, mockGpsAlerts, getDriverName, formatCurrency } from '@/lib/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

export function DashboardView() {
  const activeDriversToday = mockJourneys.filter(j => j.status !== 'ENCERRADA').length;
  const totalKm = mockJourneys.reduce((sum, j) => sum + j.kmRidden, 0);
  const revenueToday = mockJourneys.reduce((sum, j) => sum + j.revenueTotal, 0);
  const revenueYesterday = 750;

  const revenueByDriver = mockDrivers.map(driver => {
    const driverJourneys = mockJourneys.filter(j => j.driverId === driver.id);
    return {
      name: driver.name.split(' ')[0],
      Seg: 0,
      Ter: 0,
      Qua: 0,
      Qui: 0,
      Sex: driverJourneys.reduce((sum, j) => sum + j.revenueTotal, 0),
      Sab: 0,
      Dom: 0,
    };
  });

  const hoursData = Array.from({ length: 16 }, (_, i) => ({
    day: i + 1,
    hours: Math.min(184 + i * 2.5, 220),
    meta: 220,
  }));

  const journeyStatus = [
    { name: 'ABERTA', value: mockJourneys.filter(j => j.status === 'ABERTA').length, color: '#3b82f6' },
    { name: 'EM_PAUSA', value: mockJourneys.filter(j => j.status === 'EM_PAUSA').length, color: '#f59e0b' },
    { name: 'ENCERRADA', value: mockJourneys.filter(j => j.status === 'ENCERRADA').length, color: '#10b981' },
  ];

  const revChange = ((revenueToday - revenueYesterday) / revenueYesterday * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          icon={<Users size={24} className="text-success" />}
          label="Motoristas em Jornada Hoje"
          value={activeDriversToday}
          status="success"
        />
        <KPICard
          icon={<Car size={24} className="text-accent" />}
          label="Km Rodados Hoje (frota total)"
          value={totalKm}
          status="default"
        />
        <KPICard
          icon={<CurrencyDollar size={24} className="text-accent" />}
          label="Faturamento do Dia"
          value={formatCurrency(revenueToday)}
          trend={{ value: `${revChange}%`, positive: revenueToday > revenueYesterday }}
          status="default"
        />
        <KPICard
          icon={<Warning size={24} className="text-destructive" />}
          label="Alertas Ativos"
          value={mockGpsAlerts.length}
          status="danger"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Faturamento por Motorista — Semana Atual</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueByDriver}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="Sex" fill="#3b82f6" name="Sexta" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Horas Trabalhadas vs. Meta CLT — Mês Atual</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={hoursData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} label={{ value: 'Dia do Mês', position: 'insideBottom', offset: -5 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="hours" stroke="#3b82f6" name="Horas Acumuladas" strokeWidth={2} />
              <Line type="monotone" dataKey="meta" stroke="#f59e0b" strokeDasharray="5 5" name="Meta CLT" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Status das Jornadas Hoje</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={journeyStatus}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                label={(entry) => `${entry.name}: ${entry.value}`}
              >
                {journeyStatus.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Alertas de Inatividade GPS</h3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Motorista</TableHead>
                <TableHead>Última Localização</TableHead>
                <TableHead>Tempo</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockGpsAlerts.length > 0 ? (
                mockGpsAlerts.map((alert) => (
                  <TableRow key={alert.id}>
                    <TableCell className="font-medium">{getDriverName(alert.driverId)}</TableCell>
                    <TableCell className="text-sm">{alert.lastLocation}</TableCell>
                    <TableCell>
                      <Badge variant="destructive">PARADO {alert.stoppedMinutes} MIN</Badge>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3} className="text-center text-muted-foreground py-8">
                    Nenhum alerta ativo
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  );
}
