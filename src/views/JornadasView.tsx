import { Card } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockJourneys, getDriverName, getVehiclePlate, formatCurrency } from '@/lib/mockData';
import { Eye } from '@phosphor-icons/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function JornadasView() {
  const kmByDriver = mockJourneys
    .reduce((acc, j) => {
      const name = getDriverName(j.driverId).split(' ')[0];
      const existing = acc.find(d => d.name === name);
      if (existing) {
        existing.km += j.kmRidden;
      } else {
        acc.push({ name, km: j.kmRidden });
      }
      return acc;
    }, [] as { name: string; km: number }[])
    .sort((a, b) => b.km - a.km);

  const statusBadgeVariant = (status: string) => {
    if (status === 'ENCERRADA') return 'default';
    if (status === 'ABERTA') return 'secondary';
    if (status === 'EM_PAUSA') return 'secondary';
    return 'default';
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-4">
        <Input placeholder="Filtrar por motorista..." className="max-w-xs" />
        <Button variant="outline">Filtrar por Data</Button>
        <Button variant="outline">Status</Button>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Km Rodados por Motorista</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={kmByDriver} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis type="number" tick={{ fontSize: 12 }} />
            <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} width={80} />
            <Tooltip />
            <Bar dataKey="km" fill="#3b82f6" name="Km Rodados" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Jornadas</h3>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Data</TableHead>
              <TableHead>Motorista</TableHead>
              <TableHead>Veículo</TableHead>
              <TableHead>Início</TableHead>
              <TableHead>Fim</TableHead>
              <TableHead>Km</TableHead>
              <TableHead>Faturamento</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockJourneys.map((journey) => (
              <TableRow key={journey.id}>
                <TableCell>{new Date(journey.date).toLocaleDateString('pt-BR')}</TableCell>
                <TableCell className="font-medium">{getDriverName(journey.driverId)}</TableCell>
                <TableCell>{getVehiclePlate(journey.vehicleId)}</TableCell>
                <TableCell>{journey.startTime}</TableCell>
                <TableCell>{journey.endTime || '-'}</TableCell>
                <TableCell>{journey.kmRidden} km</TableCell>
                <TableCell>{formatCurrency(journey.revenueTotal)}</TableCell>
                <TableCell>
                  <Badge variant={statusBadgeVariant(journey.status)}>
                    {journey.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Button size="sm" variant="ghost">
                    <Eye size={16} />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
