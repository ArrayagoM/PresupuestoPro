import { BudgetData } from "../BudgetForm";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

interface FormStep2Props {
  data: BudgetData;
  updateData: (updates: Partial<BudgetData>) => void;
}

export const FormStep2 = ({ data, updateData }: FormStep2Props) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-bold mb-2">Datos del Cliente</h3>
        <p className="text-muted-foreground">Información del destinatario</p>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="clientName">Nombre del Cliente *</Label>
          <Input
            id="clientName"
            value={data.clientName}
            onChange={(e) => updateData({ clientName: e.target.value })}
            placeholder="Juan Pérez"
          />
        </div>

        <div>
          <Label htmlFor="clientCompany">Empresa del Cliente</Label>
          <Input
            id="clientCompany"
            value={data.clientCompany}
            onChange={(e) => updateData({ clientCompany: e.target.value })}
            placeholder="Empresa XYZ S.A."
          />
        </div>

        <div>
          <Label htmlFor="clientEmail">Email del Cliente *</Label>
          <Input
            id="clientEmail"
            type="email"
            value={data.clientEmail}
            onChange={(e) => updateData({ clientEmail: e.target.value })}
            placeholder="cliente@ejemplo.com"
          />
        </div>

        <div>
          <Label htmlFor="project">Nombre del Proyecto *</Label>
          <Input
            id="project"
            value={data.project}
            onChange={(e) => updateData({ project: e.target.value })}
            placeholder="Desarrollo Web Corporativo"
          />
        </div>
      </div>
    </div>
  );
};
