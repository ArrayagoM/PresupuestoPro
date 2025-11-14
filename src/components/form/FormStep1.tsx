import { BudgetData } from "../BudgetForm";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Upload, CheckCircle2 } from "lucide-react";

interface FormStep1Props {
  data: BudgetData;
  updateData: (updates: Partial<BudgetData>) => void;
}

export const FormStep1 = ({ data, updateData }: FormStep1Props) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-bold mb-2">Información Corporativa</h3>
        <p className="text-muted-foreground">Tus datos de contacto</p>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="name">Nombre Completo</Label>
          <div className="relative">
            <Input
              id="name"
              value={data.name}
              onChange={(e) => updateData({ name: e.target.value })}
              className="pr-10"
            />
            {data.name && (
              <CheckCircle2 className="absolute right-3 top-3 h-5 w-5 text-success" />
            )}
          </div>
        </div>

        <div>
          <Label htmlFor="email">Email</Label>
          <div className="relative">
            <Input
              id="email"
              type="email"
              value={data.email}
              onChange={(e) => updateData({ email: e.target.value })}
              className="pr-10"
            />
            {data.email.includes('@') && (
              <CheckCircle2 className="absolute right-3 top-3 h-5 w-5 text-success" />
            )}
          </div>
        </div>

        <div>
          <Label htmlFor="phone">Teléfono / WhatsApp</Label>
          <Input
            id="phone"
            value={data.phone}
            onChange={(e) => updateData({ phone: e.target.value })}
          />
        </div>

        <div>
          <Label htmlFor="company">Empresa</Label>
          <Input
            id="company"
            value={data.company}
            onChange={(e) => updateData({ company: e.target.value })}
          />
        </div>

        <div>
          <Label htmlFor="logo">Logo de la Empresa (Opcional)</Label>
          <div className="mt-2 border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer">
            <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">Click para subir logo</p>
            <p className="text-xs text-muted-foreground mt-1">PNG, JPG hasta 2MB</p>
          </div>
        </div>

        <div>
          <Label htmlFor="paymentLink">Link de Cobro (Opcional)</Label>
          <Textarea
            id="paymentLink"
            value={data.paymentLink}
            onChange={(e) => updateData({ paymentLink: e.target.value })}
            placeholder="https://mercadopago.com/tu-link"
            className="min-h-[80px]"
          />
          <p className="text-xs text-muted-foreground mt-1">
            Este link aparecerá en el presupuesto para que tu cliente pueda pagarte de inmediato
          </p>
        </div>
      </div>
    </div>
  );
};
