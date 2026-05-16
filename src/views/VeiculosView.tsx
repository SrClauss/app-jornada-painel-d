import { Card } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { mockVehicles } from '@/lib/mockData';
import { Pencil, ClockCounterClockwise } from '@phosphor-icons/react';

export function VeiculosView() {
  const rodando = mockVehicles.filter(v => v.status === 'RODANDO').length;
  const manutencao = mockVehicles.filter(v => v.status === 'MANUTENCAO').length;
  const inativos = mockVehicles.filter(v => v.status === 'INATIVO').length;

  const statusBadgeVariant = (status: string) => {
    if (status === 'RODANDO') return 'default';
    if (status === 'MANUTENCAO') return 'secondary';
    return 'destructive';
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-4 p-4 bg-muted/30 rounded-lg">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">{rodando} veículos rodando</span>
        </div>
        <div className="flex items-center gap-2 text-warning">
          <span className="text-sm font-medium">{manutencao} em manutenção</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <span className="text-sm font-medium">{inativos} inativos</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockVehicles.map((vehicle) => (
          <Card key={vehicle.id} className="p-4 hover:shadow-md transition-shadow">
            <div className="aspect-video bg-muted rounded-lg mb-3 flex items-center justify-center">
              <span className="text-4xl">🚗</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-bold text-lg">{vehicle.plate}</p>
                  <p className="text-sm text-muted-foreground">
                    {vehicle.brand} {vehicle.model} • {vehicle.year}
                  </p>
                </div>
                <Badge variant={statusBadgeVariant(vehicle.status)}>
                  {vehicle.status}
                </Badge>
              </div>
              <div className="text-sm space-y-1">
                <p><span className="text-muted-foreground">Cor:</span> {vehicle.color}</p>
                <p><span className="text-muted-foreground">Km:</span> {vehicle.currentKm.toLocaleString('pt-BR')}</p>
                <p><span className="text-muted-foreground">Próximo IPVA:</span> {new Date(vehicle.nextIpva).toLocaleDateString('pt-BR')}</p>
                <p><span className="text-muted-foreground">Próxima Revisão:</span> {vehicle.nextRevision.toLocaleString('pt-BR')} km</p>
              </div>
              <div className="flex gap-2 pt-2">
                <Button size="sm" variant="outline" className="flex-1">
                  <Pencil size={16} className="mr-1" />
                  Editar
                </Button>
                <Button size="sm" variant="outline" className="flex-1">
                  <ClockCounterClockwise size={16} className="mr-1" />
                  Histórico
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
