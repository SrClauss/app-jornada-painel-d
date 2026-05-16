import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Gear, Bell, Database, Shield } from '@phosphor-icons/react';
import { mockSettings } from '@/lib/mockData';
import { toast } from 'sonner';

export function ConfiguracoesView() {
  const [settings, setSettings] = useState(mockSettings);

  const handleSave = () => {
    toast.success('Configurações salvas com sucesso!');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-foreground">Configurações</h1>
        <p className="text-muted-foreground mt-1">Gerencie as configurações do sistema</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Gear className="text-primary" size={24} />
              <CardTitle>Configurações Gerais</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="company-name">Nome da Empresa</Label>
              <Input
                id="company-name"
                value={settings.companyName}
                onChange={(e) => setSettings({ ...settings, companyName: e.target.value })}
              />
            </div>

            <Separator />

            <div className="space-y-4">
              <h4 className="font-medium">Metas CLT</h4>
              
              <div className="space-y-2">
                <Label htmlFor="monthly-hours">Meta de Horas Mensais</Label>
                <Input
                  id="monthly-hours"
                  type="number"
                  value={settings.monthlyHoursGoal}
                  onChange={(e) => setSettings({ ...settings, monthlyHoursGoal: Number(e.target.value) })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="weekly-hours">Meta de Horas Semanais</Label>
                <Input
                  id="weekly-hours"
                  type="number"
                  value={settings.weeklyHoursGoal}
                  onChange={(e) => setSettings({ ...settings, weeklyHoursGoal: Number(e.target.value) })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="daily-hours">Meta de Horas Diárias</Label>
                <Input
                  id="daily-hours"
                  type="number"
                  value={settings.dailyHoursGoal}
                  onChange={(e) => setSettings({ ...settings, dailyHoursGoal: Number(e.target.value) })}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="text-warning" size={24} />
              <CardTitle>Alertas & Notificações</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <h4 className="font-medium">Limites de Alerta</h4>
              
              <div className="space-y-2">
                <Label htmlFor="gps-inactivity">Inatividade GPS (minutos)</Label>
                <Input
                  id="gps-inactivity"
                  type="number"
                  value={settings.alertThresholds.gpsInactivityMinutes}
                  onChange={(e) => setSettings({
                    ...settings,
                    alertThresholds: {
                      ...settings.alertThresholds,
                      gpsInactivityMinutes: Number(e.target.value),
                    },
                  })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cnh-expiration">Vencimento CNH (dias)</Label>
                <Input
                  id="cnh-expiration"
                  type="number"
                  value={settings.alertThresholds.cnhExpirationDays}
                  onChange={(e) => setSettings({
                    ...settings,
                    alertThresholds: {
                      ...settings.alertThresholds,
                      cnhExpirationDays: Number(e.target.value),
                    },
                  })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ipva-expiration">Vencimento IPVA (dias)</Label>
                <Input
                  id="ipva-expiration"
                  type="number"
                  value={settings.alertThresholds.ipvaExpirationDays}
                  onChange={(e) => setSettings({
                    ...settings,
                    alertThresholds: {
                      ...settings.alertThresholds,
                      ipvaExpirationDays: Number(e.target.value),
                    },
                  })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="revision-km">Alerta Revisão (km)</Label>
                <Input
                  id="revision-km"
                  type="number"
                  value={settings.alertThresholds.revisionKmWarning}
                  onChange={(e) => setSettings({
                    ...settings,
                    alertThresholds: {
                      ...settings.alertThresholds,
                      revisionKmWarning: Number(e.target.value),
                    },
                  })}
                />
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <h4 className="font-medium">Canais de Notificação</h4>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="email-notifications">E-mail</Label>
                <Switch
                  id="email-notifications"
                  checked={settings.notifications.email}
                  onCheckedChange={(checked) => setSettings({
                    ...settings,
                    notifications: { ...settings.notifications, email: checked },
                  })}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="sms-notifications">SMS</Label>
                <Switch
                  id="sms-notifications"
                  checked={settings.notifications.sms}
                  onCheckedChange={(checked) => setSettings({
                    ...settings,
                    notifications: { ...settings.notifications, sms: checked },
                  })}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="push-notifications">Push</Label>
                <Switch
                  id="push-notifications"
                  checked={settings.notifications.push}
                  onCheckedChange={(checked) => setSettings({
                    ...settings,
                    notifications: { ...settings.notifications, push: checked },
                  })}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Database className="text-accent" size={24} />
              <CardTitle>Importação de Dados</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="csv-separator">Separador CSV</Label>
              <Input
                id="csv-separator"
                value={settings.csvFormat.separator}
                onChange={(e) => setSettings({
                  ...settings,
                  csvFormat: { ...settings.csvFormat, separator: e.target.value },
                })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="csv-encoding">Encoding</Label>
              <Input
                id="csv-encoding"
                value={settings.csvFormat.encoding}
                onChange={(e) => setSettings({
                  ...settings,
                  csvFormat: { ...settings.csvFormat, encoding: e.target.value },
                })}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="text-success" size={24} />
              <CardTitle>Segurança</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Alterar Senha</Label>
              <Input type="password" placeholder="Senha atual" />
            </div>

            <div className="space-y-2">
              <Input type="password" placeholder="Nova senha" />
            </div>

            <div className="space-y-2">
              <Input type="password" placeholder="Confirmar nova senha" />
            </div>

            <Button variant="outline" className="w-full">Alterar Senha</Button>

            <Separator />

            <div className="space-y-2">
              <h4 className="font-medium">Autenticação em Dois Fatores</h4>
              <p className="text-sm text-muted-foreground">
                Adicione uma camada extra de segurança à sua conta
              </p>
              <Button variant="outline" className="w-full">Configurar 2FA</Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end gap-4">
        <Button variant="outline">Cancelar</Button>
        <Button onClick={handleSave}>Salvar Configurações</Button>
      </div>
    </div>
  );
}
