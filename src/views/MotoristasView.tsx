import { Card } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { mockDrivers } from '@/lib/mockData';
import { Eye, Pencil, UserMinus } from '@phosphor-icons/react';

export function MotoristasView() {
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  const statusBadgeVariant = (status: string) => {
    return status === 'ATIVO' ? 'default' : 'destructive';
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-4 items-center justify-between">
        <Input placeholder="Buscar por nome ou e-mail..." className="max-w-md" />
        <div className="flex gap-2">
          <Button variant="outline">Filtrar por Role</Button>
          <Button variant="outline">Filtrar por Situação</Button>
          <Button>+ Novo Motorista</Button>
        </div>
      </div>

      <Card className="p-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Motorista</TableHead>
              <TableHead>E-mail</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Situação</TableHead>
              <TableHead>Nível</TableHead>
              <TableHead>Jornada Hoje</TableHead>
              <TableHead>Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockDrivers.map((driver) => (
              <TableRow key={driver.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-accent text-accent-foreground text-xs">
                        {getInitials(driver.name)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{driver.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">{driver.email}</TableCell>
                <TableCell>
                  <Badge variant="outline">{driver.role}</Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={statusBadgeVariant(driver.status)}>
                    {driver.status}
                  </Badge>
                </TableCell>
                <TableCell>{driver.level}</TableCell>
                <TableCell>
                  {driver.hasJourneyToday ? (
                    <Badge className="bg-success text-success-foreground">Sim</Badge>
                  ) : (
                    <span className="text-muted-foreground">Não</span>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Button size="sm" variant="ghost">
                      <Eye size={16} />
                    </Button>
                    <Button size="sm" variant="ghost">
                      <Pencil size={16} />
                    </Button>
                    <Button size="sm" variant="ghost">
                      <UserMinus size={16} />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
