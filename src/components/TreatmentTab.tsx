import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Trash2 } from "lucide-react";
import type { TreatmentDose } from "@/lib/params-schema";

interface TreatmentTabProps {
  doses: TreatmentDose[];
  onChange: (doses: TreatmentDose[]) => void;
}

export function TreatmentTab({ doses, onChange }: TreatmentTabProps) {
  const addDose = () => {
    onChange([
      ...doses,
      { id: crypto.randomUUID(), day: 0, cells: 1000 },
    ]);
  };

  const removeDose = (id: string) => {
    onChange(doses.filter((d) => d.id !== id));
  };

  const updateDose = (id: string, field: "day" | "cells", value: number) => {
    onChange(doses.map((d) => (d.id === id ? { ...d, [field]: value } : d)));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-semibold text-foreground">CAR T-Cell Doses</Label>
        <Button size="sm" variant="outline" onClick={addDose} className="gap-1.5 text-xs">
          <Plus className="h-3.5 w-3.5" /> Add Dose
        </Button>
      </div>
      <div className="space-y-2">
        {doses.map((dose) => (
          <div
            key={dose.id}
            className="flex items-center gap-3 rounded-md bg-secondary/50 p-3 border border-border"
          >
            <div className="flex-1 space-y-1">
              <Label className="text-xs text-muted-foreground">Day</Label>
              <Input
                type="number"
                min={0}
                value={dose.day}
                onChange={(e) => updateDose(dose.id, "day", parseInt(e.target.value) || 0)}
                className="h-8 font-mono text-sm bg-secondary"
              />
            </div>
            <div className="flex-1 space-y-1">
              <Label className="text-xs text-muted-foreground">Cells</Label>
              <Input
                type="number"
                min={0}
                value={dose.cells}
                onChange={(e) => updateDose(dose.id, "cells", parseInt(e.target.value) || 0)}
                className="h-8 font-mono text-sm bg-secondary"
              />
            </div>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => removeDose(dose.id)}
              className="mt-5 h-8 w-8 text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
        {doses.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-4">
            No doses configured. Click "Add Dose" to begin.
          </p>
        )}
      </div>
    </div>
  );
}
