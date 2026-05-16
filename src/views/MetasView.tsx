import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Target, Trophy, TrendUp, CurrencyDollar } from '@phosphor-icons/react';
import { mockGoals, mockDrivers, mockPerformanceMetrics, getDriverName, formatCurrency } from '@/lib/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export function MetasView() {
  const totalBonusMonth = mockPerformanceMetrics.reduce((sum, m) => {
    const driver = mockDrivers.find(d => d.id === m.driverId);
    return sum + (driver?.monthlyBonus || 0);
  }, 0);

  const activeGoals = mockGoals.filter(g => g.active).length;

  const bonusChartData = mockPerformanceMetrics.map(metric => ({
    name: getDriverName(metric.driverId),
    bonus: mockDrivers.find(d => d.id === metric.driverId)?.monthlyBonus || 0,
  }));

  const getGoalTypeName = (type: string) => {
    switch (type) {
      case 'FATURAMENTO_DIA': return 'Faturamento Diário';
      case 'KM_MES': return 'KM Mensal';
      case 'HORAS_MES': return 'Horas Mensais';
      default: return type;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Metas & Bônus</h1>
          <p className="text-muted-foreground mt-1">Gestão de metas e incentivos</p>
        </div>
        <Button>
          <Target size={20} className="mr-2" />
          Nova Meta
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-accent/10 rounded-lg">
                <Target className="text-accent" size={24} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Metas Ativas</p>
                <p className="text-2xl font-semibold">{activeGoals}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-warning/10 rounded-lg">
                <CurrencyDollar className="text-warning" size={24} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Bônus Total (Mês)</p>
                <p className="text-2xl font-semibold">{formatCurrency(totalBonusMonth)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-success/10 rounded-lg">
                <Trophy className="text-success" size={24} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Motoristas Ativos</p>
                <p className="text-2xl font-semibold">{mockDrivers.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Bônus Acumulado no Mês por Motorista</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={bonusChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value) => formatCurrency(Number(value))} />
              <Bar dataKey="bonus" fill="hsl(var(--accent))" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Metas Cadastradas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mockGoals.map(goal => (
              <Card key={goal.id} className="border-2">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-semibold text-lg">{getGoalTypeName(goal.type)}</h3>
                      <p className="text-sm text-muted-foreground">
                        {goal.reference === 'GERAL' ? 'Geral' : getDriverName(goal.driverId || '')}
                      </p>
                    </div>
                    <Badge variant={goal.active ? 'default' : 'secondary'}>
                      {goal.active ? 'Ativa' : 'Inativa'}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Faixa Mínima:</span>
                      <span className="font-semibold">
                        {goal.type === 'FATURAMENTO_DIA' ? formatCurrency(goal.minValue) : goal.minValue}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Faixa Máxima:</span>
                      <span className="font-semibold">
                        {goal.type === 'FATURAMENTO_DIA' ? formatCurrency(goal.maxValue) : goal.maxValue}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm pt-2 border-t">
                      <span className="text-muted-foreground">Bônus:</span>
                      <span className="font-bold text-success">{formatCurrency(goal.bonusValue)}</span>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-4">
                    <Button variant="outline" size="sm" className="flex-1">Editar</Button>
                    <Button variant="outline" size="sm" className="flex-1">Excluir</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
