import { BudgetData } from "../BudgetForm";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Switch } from "../ui/switch";
import { Plus, Trash2 } from "lucide-react";

interface FormStep3Props {
  data: BudgetData;
  updateData: (updates: Partial<BudgetData>) => void;
}

export const FormStep3 = ({ data, updateData }: FormStep3Props) => {
  const addItem = () => {
    const newItem = {
      id: Date.now().toString(),
      concept: "",
      description: "",
      quantity: 1,
      unitPrice: 0,
    };
    updateData({ items: [...data.items, newItem] });
  };

  const removeItem = (id: string) => {
    if (data.items.length > 1) {
      updateData({ items: data.items.filter(item => item.id !== id) });
    }
  };

  const updateItem = (id: string, field: string, value: any) => {
    const updatedItems = data.items.map(item =>
      item.id === id ? { ...item, [field]: value } : item
    );
    updateData({ items: updatedItems });
  };

  const calculateSubtotal = () => {
    return data.items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
  };

  const calculateVAT = () => {
    return data.includeVAT ? calculateSubtotal() * 0.21 : 0;
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateVAT();
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-bold mb-2">Items del Presupuesto</h3>
        <p className="text-muted-foreground">Detalla los servicios o productos</p>
      </div>

      <div className="space-y-6">
        {data.items.map((item, index) => (
          <div key={item.id} className="bg-muted/30 rounded-lg p-4 space-y-4 relative">
            {data.items.length > 1 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeItem(item.id)}
                className="absolute top-2 right-2 text-destructive hover:text-destructive/90"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}

            <div className="font-medium text-sm text-muted-foreground">Item {index + 1}</div>

            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Label>Concepto</Label>
                <Input
                  value={item.concept}
                  onChange={(e) => updateItem(item.id, 'concept', e.target.value)}
                  placeholder="Diseño Web"
                />
              </div>

              <div className="col-span-2">
                <Label>Descripción</Label>
                <Textarea
                  value={item.description}
                  onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                  placeholder="Desarrollo de sitio web responsive..."
                  className="min-h-[80px]"
                />
              </div>

              <div>
                <Label>Cantidad</Label>
                <Input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => updateItem(item.id, 'quantity', parseInt(e.target.value) || 1)}
                />
              </div>

              <div>
                <Label>Precio Unitario</Label>
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  value={item.unitPrice}
                  onChange={(e) => updateItem(item.id, 'unitPrice', parseFloat(e.target.value) || 0)}
                  placeholder="0.00"
                />
              </div>

              <div className="col-span-2 text-right">
                <span className="text-sm text-muted-foreground">Subtotal: </span>
                <span className="font-bold text-lg">
                  ${(item.quantity * item.unitPrice).toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>
        ))}

        <Button
          onClick={addItem}
          variant="outline"
          className="w-full border-dashed"
        >
          <Plus className="mr-2 h-4 w-4" />
          Añadir otra línea
        </Button>
      </div>

      {/* Totals */}
      <div className="bg-primary/5 rounded-lg p-6 space-y-3 border border-primary/20">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Subtotal:</span>
          <span className="font-semibold text-lg">
            ${calculateSubtotal().toLocaleString('es-AR', { minimumFractionDigits: 2 })}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Switch
              checked={data.includeVAT}
              onCheckedChange={(checked) => updateData({ includeVAT: checked })}
            />
            <Label>IVA (21%)</Label>
          </div>
          <span className="font-semibold text-lg">
            ${calculateVAT().toLocaleString('es-AR', { minimumFractionDigits: 2 })}
          </span>
        </div>

        <div className="border-t border-border pt-3 flex items-center justify-between">
          <span className="text-xl font-bold">TOTAL:</span>
          <span className="text-3xl font-bold text-primary">
            ${calculateTotal().toLocaleString('es-AR', { minimumFractionDigits: 2 })}
          </span>
        </div>
      </div>
    </div>
  );
};
