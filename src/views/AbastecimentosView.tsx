import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Drop, MapPin, Calendar, TrendUp } from '@phosphor-icons/react';
import { mockRefuelings, mockDrivers, mockVehicles, formatCurrency, formatDate, getDriverName, getVehiclePlate } from '@/lib/mockData';

export function AbastecimentosView() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDriver, setFilterDriver] = useState('all');
  const [filterVehicle, setFilterVehicle] = useState('all');

  const filteredRefuelings = mockRefuelings.filter(refuel => {
    const matchesSearch = 
      getDriverName(refuel.driverId).toLowerCase().includes(searchTerm.toLowerCase()) ||
      getVehiclePlate(refuel.vehicleId).toLowerCase().includes(searchTerm.toLowerCase()) ||
      refuel.station.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDriver = filterDriver === 'all' || refuel.driverId === filterDriver;
    const matchesVehicle = filterVehicle === 'all' || refuel.vehicleId === filterVehicle;
    
    return matchesSearch && matchesDriver && matchesVehicle;
  });

  const totalGnv = mockRefuelings.reduce((sum, r) => sum + r.gnv, 0);
  const totalGasoline = mockRefuelings.reduce((sum, r) => sum + r.gasoline, 0);
  const totalEthanol = mockRefuelings.reduce((sum, r) => sum + r.ethanol, 0);
  const totalCost = mockRefuelings.reduce((sum, r) => sum + r.total, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-foreground">Abastecimentos</h1>
        <p className="text-muted-foreground mt-1">Controle de abastecimentos da frota</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-accent/10 rounded-lg">
                <Drop className="text-accent" size={24} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total GNV</p>
                <p className="text-2xl font-semibold">{formatCurrency(totalGnv)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-warning/10 rounded-lg">
                <Drop className="text-warning" size={24} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Gasolina</p>
                <p className="text-2xl font-semibold">{formatCurrency(totalGasoline)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-success/10 rounded-lg">
                <Drop className="text-success" size={24} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Etanol</p>
                <p className="text-2xl font-semibold">{formatCurrency(totalEthanol)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-lg">
                <TrendUp className="text-primary" size={24} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Custo Total</p>
                <p className="text-2xl font-semibold">{formatCurrency(totalCost)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row justify-between gap-4">
            <CardTitle>Histórico de Abastecimentos</CardTitle>
            <div className="flex flex-col md:flex-row gap-2">
              <Input
                placeholder="Buscar..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full md:w-64"
              />
              <Select value={filterDriver} onValueChange={setFilterDriver}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Motorista" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos Motoristas</SelectItem>
                  {mockDrivers.map(driver => (
                    <SelectItem key={driver.id} value={driver.id}>{driver.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={filterVehicle} onValueChange={setFilterVehicle}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Veículo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos Veículos</SelectItem>
                  {mockVehicles.map(vehicle => (
                    <SelectItem key={vehicle.id} value={vehicle.id}>{vehicle.plate}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Data</TableHead>
                  <TableHead>Hora</TableHead>
                  <TableHead>Motorista</TableHead>
                  <TableHead>Veículo</TableHead>
                  <TableHead>Km</TableHead>
                  <TableHead>Posto</TableHead>
                  <TableHead>GNV</TableHead>
                  <TableHead>Gasolina</TableHead>
                  <TableHead>Etanol</TableHead>
                  <TableHead>Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRefuelings.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={10} className="text-center text-muted-foreground py-8">
                      Nenhum abastecimento encontrado
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredRefuelings.map(refuel => (
                    <TableRow key={refuel.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Calendar size={16} className="text-muted-foreground" />
                          {formatDate(refuel.date)}
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-sm">{refuel.time}</TableCell>
                      <TableCell className="font-medium">{getDriverName(refuel.driverId)}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{getVehiclePlate(refuel.vehicleId)}</Badge>
                      </TableCell>
                      <TableCell className="font-mono text-sm">{refuel.km.toLocaleString()}</TableCell>
                      <TableCell className="text-sm">
                        <div className="flex items-center gap-1">
                          <MapPin size={14} className="text-muted-foreground" />
                          {refuel.station}
                        </div>
                      </TableCell>
                      <TableCell className={refuel.gnv > 0 ? 'font-medium' : 'text-muted-foreground'}>
                        {refuel.gnv > 0 ? formatCurrency(refuel.gnv) : '—'}
                      </TableCell>
                      <TableCell className={refuel.gasoline > 0 ? 'font-medium' : 'text-muted-foreground'}>
                        {refuel.gasoline > 0 ? formatCurrency(refuel.gasoline) : '—'}
                      </TableCell>
                      <TableCell className={refuel.ethanol > 0 ? 'font-medium' : 'text-muted-foreground'}>
                        {refuel.ethanol > 0 ? formatCurrency(refuel.ethanol) : '—'}
                      </TableCell>
                      <TableCell className="font-semibold">{formatCurrency(refuel.total)}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
