import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Wrench, CurrencyDollar, Clock, TrendUp } from '@phosphor-icons/react';
import { mockMaintenance, mockVehicles, getDriverName, getVehiclePlate, formatCurrency, formatDate } from '@/lib/mockData';

export function ManutencoesView() {
  const totalCost = mockMaintenance.reduce((sum, m) => sum + m.cost, 0);
  const inProgress = mockMaintenance.filter(m => m.status === 'EM_ANDAMENTO').length;
  const completed = mockMaintenance.filter(m => m.status === 'CONCLUIDA').length;
  
  const upcomingRevisions = mockVehicles.filter(
    v => v.nextRevision - v.currentKm <= 500
  ).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-foreground">Manutenções</h1>
        <p className="text-muted-foreground mt-1">Controle de manutenções da frota</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-destructive/10 rounded-lg">
                <CurrencyDollar className="text-destructive" size={24} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Gasto Total</p>
                <p className="text-2xl font-semibold">{formatCurrency(totalCost)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-warning/10 rounded-lg">
                <Clock className="text-warning" size={24} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Em Andamento</p>
                <p className="text-2xl font-semibold">{inProgress}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-success/10 rounded-lg">
                <Wrench className="text-success" size={24} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Concluídas</p>
                <p className="text-2xl font-semibold">{completed}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-accent/10 rounded-lg">
                <TrendUp className="text-accent" size={24} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Revisões Próximas</p>
                <p className="text-2xl font-semibold">{upcomingRevisions}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Histórico de Manutenções</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Data Entrada</TableHead>
                  <TableHead>Veículo</TableHead>
                  <TableHead>Motorista</TableHead>
                  <TableHead>Oficina</TableHead>
                  <TableHead>Serviço</TableHead>
                  <TableHead>Valor</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Km Atual</TableHead>
                  <TableHead>Próxima Revisão</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockMaintenance.map(maintenance => (
                  <TableRow key={maintenance.id}>
                    <TableCell>{formatDate(maintenance.entryDate)}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{getVehiclePlate(maintenance.vehicleId)}</Badge>
                    </TableCell>
                    <TableCell className="font-medium">{getDriverName(maintenance.driverId)}</TableCell>
                    <TableCell className="text-sm">{maintenance.workshop}</TableCell>
                    <TableCell className="text-sm max-w-xs">{maintenance.service}</TableCell>
                    <TableCell className="font-semibold">{formatCurrency(maintenance.cost)}</TableCell>
                    <TableCell>
                      <Badge variant={maintenance.status === 'EM_ANDAMENTO' ? 'default' : 'secondary'}>
                        {maintenance.status === 'EM_ANDAMENTO' ? 'Em Andamento' : 'Concluída'}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono text-sm">{maintenance.km.toLocaleString()}</TableCell>
                    <TableCell className="font-mono text-sm">
                      {maintenance.nextRevisionKm.toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
