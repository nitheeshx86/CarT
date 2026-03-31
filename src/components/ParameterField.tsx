import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ParameterFieldProps {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  slider?: boolean;
  error?: string;
  unit?: string;
}

export function ParameterField({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  slider = false,
  error,
  unit,
}: ParameterFieldProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-medium text-foreground">
          {label}
          {unit && <span className="ml-1 text-muted-foreground text-xs">({unit})</span>}
        </Label>
        <Input
          type="number"
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          min={min}
          max={max}
          step={step}
          className={`w-28 h-8 text-right font-mono text-sm bg-secondary border-border ${
            error ? "border-destructive ring-1 ring-destructive" : ""
          }`}
        />
      </div>
      {slider && min !== undefined && max !== undefined && (
        <Slider
          value={[value]}
          onValueChange={([v]) => onChange(v)}
          min={min}
          max={max}
          step={step}
          className="py-1"
        />
      )}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
