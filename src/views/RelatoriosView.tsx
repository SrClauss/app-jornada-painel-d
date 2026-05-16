import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FileText, Upload, Warning } from '@phosphor-icons/react';
import { mockReports, mockPerformanceMetrics, getDriverName, formatCurrency } from '@/lib/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

export function RelatoriosView() {
  const [activeTab, setActiveTab] = useState('comparativo');

  const comparativoChartData = mockReports.map(report => ({
    name: getDriverName(report.driverId || ''),
    declarado: report.kmDeclared,
    plataforma: report.km99,
  }));

  const radarData = mockPerformanceMetrics.map(metric => ({
    motorista: getDriverName(metric.driverId),
    Horas: (metric.hours / 220) * 100,
    KM: (metric.km / 4000) * 100,
    Faturamento: (metric.revenue / 7000) * 100,
    Pontualidade: metric.punctuality,
    Segurança: metric.incidents === 0 ? 100 : 50,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-foreground">Relatórios</h1>
        <p className="text-muted-foreground mt-1">Análises e comparativos de desempenho</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="comparativo">Comparativo Plataformas</TabsTrigger>
          <TabsTrigger value="desempenho">Desempenho Mensal</TabsTrigger>
          <TabsTrigger value="importar">Importar CSV</TabsTrigger>
        </TabsList>

        <TabsContent value="comparativo" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>KM Declarado vs Plataforma 99</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={comparativoChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="declarado" fill="hsl(var(--primary))" name="KM Declarado" />
                  <Bar dataKey="plataforma" fill="hsl(var(--accent))" name="KM Plataforma 99" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Inconsistências Detectadas</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Motorista</TableHead>
                    <TableHead>KM Jornada</TableHead>
                    <TableHead>KM 99</TableHead>
                    <TableHead>Delta KM</TableHead>
                    <TableHead>Fat. Declarado</TableHead>
                    <TableHead>Fat. Plataformas</TableHead>
                    <TableHead>Delta Fat.</TableHead>
                    <TableHead>Alerta</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockReports.map(report => (
                    <TableRow key={report.id}>
                      <TableCell className="font-medium">{getDriverName(report.driverId || '')}</TableCell>
                      <TableCell className="font-mono">{report.kmDeclared}</TableCell>
                      <TableCell className="font-mono">{report.km99}</TableCell>
                      <TableCell className={report.kmDelta > 20 ? 'text-destructive font-semibold' : ''}>
                        {report.kmDelta.toFixed(1)}%
                      </TableCell>
                      <TableCell>{formatCurrency(report.revenueDeclared)}</TableCell>
                      <TableCell>{formatCurrency(report.revenuePlatforms)}</TableCell>
                      <TableCell className={report.revenueDelta > 20 ? 'text-destructive font-semibold' : ''}>
                        {report.revenueDelta.toFixed(1)}%
                      </TableCell>
                      <TableCell>
                        {report.hasInconsistency && (
                          <Badge variant="destructive" className="gap-1">
                            <Warning size={14} />
                            INCONSISTÊNCIA
                          </Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="desempenho" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Performance dos Motoristas</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={radarData[0] ? [radarData[0]] : []}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="motorista" tick={false} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} />
                  <Radar name="Horas" dataKey="Horas" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.3} />
                  <Radar name="KM" dataKey="KM" stroke="hsl(var(--accent))" fill="hsl(var(--accent))" fillOpacity={0.3} />
                  <Radar name="Faturamento" dataKey="Faturamento" stroke="hsl(var(--success))" fill="hsl(var(--success))" fillOpacity={0.3} />
                  <Radar name="Pontualidade" dataKey="Pontualidade" stroke="hsl(var(--warning))" fill="hsl(var(--warning))" fillOpacity={0.3} />
                  <Radar name="Segurança" dataKey="Segurança" stroke="hsl(var(--destructive))" fill="hsl(var(--destructive))" fillOpacity={0.3} />
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Ranking de Desempenho</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Posição</TableHead>
                    <TableHead>Motorista</TableHead>
                    <TableHead>Horas</TableHead>
                    <TableHead>KM</TableHead>
                    <TableHead>Faturamento</TableHead>
                    <TableHead>Score</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockPerformanceMetrics.map(metric => (
                    <TableRow key={metric.driverId}>
                      <TableCell>
                        <Badge variant={metric.rank === 1 ? 'default' : 'outline'}>
                          #{metric.rank}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">{getDriverName(metric.driverId)}</TableCell>
                      <TableCell>{metric.hours}h</TableCell>
                      <TableCell className="font-mono">{metric.km}</TableCell>
                      <TableCell>{formatCurrency(metric.revenue)}</TableCell>
                      <TableCell>
                        <Badge variant={metric.score >= 90 ? 'default' : 'secondary'}>
                          {metric.score}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="importar" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Importar Dados CSV</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="border-2 border-dashed border-border rounded-lg p-12 text-center hover:border-accent transition-colors cursor-pointer">
                <Upload size={48} className="mx-auto text-muted-foreground mb-4" />
                <p className="text-lg font-medium mb-2">Arraste um arquivo CSV aqui</p>
                <p className="text-sm text-muted-foreground mb-4">ou clique para selecionar</p>
                <Button>
                  <FileText size={20} className="mr-2" />
                  Selecionar Arquivo
                </Button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Tipo de Arquivo</label>
                  <select className="w-full mt-1 p-2 border rounded-md">
                    <option>Uber - Relatório de Corridas</option>
                    <option>99 Táxi - Relatório de Corridas</option>
                    <option>Relatório Personalizado</option>
                  </select>
                </div>

                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-medium mb-2">Formato Esperado:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Data, Hora, Motorista, KM Rodados, Valor</li>
                    <li>• Separador: vírgula (,)</li>
                    <li>• Encoding: UTF-8</li>
                  </ul>
                </div>

                <Button className="w-full" disabled>Processar Arquivo</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
