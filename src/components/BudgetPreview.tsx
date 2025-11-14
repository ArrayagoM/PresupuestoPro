import { BudgetData } from "./BudgetForm";
import { Card } from "./ui/card";
import { FileText } from "lucide-react";

interface BudgetPreviewProps {
  data: BudgetData;
}

export const BudgetPreview = ({ data }: BudgetPreviewProps) => {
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
    <div className="lg:sticky lg:top-24 h-fit">
      <Card className="p-8 bg-card shadow-[var(--shadow-soft)]">
        <div className="flex items-center gap-2 mb-6">
          <FileText className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold">Vista Previa</h3>
        </div>

        <div className="space-y-6 text-sm">
          {/* Header */}
          <div className="border-b border-border pb-4">
            <div className="font-bold text-xl mb-2">{data.company || "Tu Empresa"}</div>
            <div className="text-muted-foreground space-y-1">
              <div>{data.name || "Tu Nombre"}</div>
              <div>{data.email || "tu@email.com"}</div>
              <div>{data.phone || "+54 XXX XXX XXX"}</div>
            </div>
          </div>

          {/* Client Info */}
          {data.clientName && (
            <div className="border-b border-border pb-4">
              <div className="text-xs text-muted-foreground mb-2">PRESUPUESTO PARA:</div>
              <div className="font-semibold">{data.clientName}</div>
              {data.clientCompany && <div className="text-muted-foreground">{data.clientCompany}</div>}
              {data.clientEmail && <div className="text-muted-foreground">{data.clientEmail}</div>}
            </div>
          )}

          {/* Project */}
          {data.project && (
            <div className="border-b border-border pb-4">
              <div className="text-xs text-muted-foreground mb-2">PROYECTO:</div>
              <div className="font-semibold">{data.project}</div>
            </div>
          )}

          {/* Items */}
          {data.items.some(item => item.concept) && (
            <div className="space-y-3">
              <div className="text-xs text-muted-foreground mb-2">ITEMS:</div>
              {data.items.filter(item => item.concept).map((item) => (
                <div key={item.id} className="bg-muted/30 rounded p-3 space-y-1">
                  <div className="font-medium">{item.concept}</div>
                  {item.description && (
                    <div className="text-xs text-muted-foreground">{item.description}</div>
                  )}
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">
                      {item.quantity} × ${item.unitPrice.toLocaleString('es-AR')}
                    </span>
                    <span className="font-semibold">
                      ${(item.quantity * item.unitPrice).toLocaleString('es-AR')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Totals */}
          {calculateSubtotal() > 0 && (
            <div className="bg-primary/5 rounded-lg p-4 space-y-2 border border-primary/20">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal:</span>
                <span className="font-semibold">
                  ${calculateSubtotal().toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                </span>
              </div>
              {data.includeVAT && (
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">IVA (21%):</span>
                  <span className="font-semibold">
                    ${calculateVAT().toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              )}
              <div className="border-t border-border pt-2 flex justify-between">
                <span className="font-bold">TOTAL:</span>
                <span className="font-bold text-xl text-primary">
                  ${calculateTotal().toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};
