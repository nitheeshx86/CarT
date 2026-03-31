import { useState, useMemo } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ParameterField } from "@/components/ParameterField";
import { TreatmentTab } from "@/components/TreatmentTab";
import { JsonPreview } from "@/components/JsonPreview";
import {
  paramsSchema,
  defaultParams,
  type ParamsConfig,
  type TreatmentDose,
} from "@/lib/params-schema";
import { Beaker, Settings, Wind, Crosshair, Syringe } from "lucide-react";

export default function Index() {
  const [seed, setSeed] = useState(defaultParams.seed);
  const [simTime, setSimTime] = useState(defaultParams.total_minutes_to_simulate);
  const [tumorRadius, setTumorRadius] = useState(defaultParams.initial_tumor_radius);
  const [doses, setDoses] = useState<TreatmentDose[]>([
    { id: "1", day: 0, cells: 3957 },
    { id: "2", day: 8, cells: 3957 },
  ]);
  const [diffCoeff, setDiffCoeff] = useState(defaultParams.diffusion_coefficient_oxygen);
  const [o2Ref, setO2Ref] = useState(defaultParams.oxygen_reference_level);
  const [o2Sat, setO2Sat] = useState(defaultParams.oxygen_saturation);
  const [chemoBias, setChemoBias] = useState(defaultParams.migration_bias_cart);
  const [killRate, setKillRate] = useState(defaultParams.kill_rate_cart);

  const treatment: Record<string, number> = {};
  doses.forEach((d) => {
    treatment[String(d.day)] = d.cells;
  });

  const params: ParamsConfig = {
    seed,
    total_minutes_to_simulate: simTime,
    initial_tumor_radius: tumorRadius,
    treatment,
    diffusion_coefficient_oxygen: diffCoeff,
    oxygen_reference_level: o2Ref,
    oxygen_saturation: o2Sat,
    migration_bias_cart: chemoBias,
    kill_rate_cart: killRate,
  };

  const validation = useMemo(() => paramsSchema.safeParse(params), [params]);
  const fieldErrors: Record<string, string> = {};
  if (!validation.success) {
    validation.error.issues.forEach((issue) => {
      const key = issue.path[0] as string;
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    });
  }

  const tabItems = [
    { value: "general", label: "General", icon: Settings },
    { value: "treatment", label: "Treatment", icon: Syringe },
    { value: "environment", label: "Environment", icon: Wind },
    { value: "cart", label: "CAR-T", icon: Crosshair },
  ];

  return (
    <div className="dark h-screen flex flex-col bg-background text-foreground">
      {/* Header */}
      <header className="flex items-center gap-3 px-6 py-3 border-b border-border bg-card">
        <Beaker className="h-5 w-5 text-primary" />
        <h1 className="text-lg font-semibold tracking-tight">
          CartopiaX <span className="text-primary">Parameter Studio</span>
        </h1>
        <span className="ml-auto text-xs text-muted-foreground font-mono">v1.0</span>
      </header>

      {/* Split layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: Config */}
        <div className="w-1/2 border-r border-border flex flex-col">
          <Tabs defaultValue="general" className="flex flex-col flex-1 overflow-hidden">
            <div className="px-4 pt-3">
              <TabsList className="w-full grid grid-cols-4 bg-secondary">
                {tabItems.map((t) => (
                  <TabsTrigger key={t.value} value={t.value} className="gap-1.5 text-xs">
                    <t.icon className="h-3.5 w-3.5" />
                    {t.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            <ScrollArea className="flex-1 px-4 py-4">
              <TabsContent value="general" className="mt-0 space-y-5">
                <Card className="p-4 space-y-5 bg-card border-border">
                  <ParameterField label="Seed" value={seed} onChange={setSeed} error={fieldErrors.seed} />
                  <ParameterField
                    label="Simulation Time"
                    unit="minutes"
                    value={simTime}
                    onChange={setSimTime}
                    slider
                    min={1440}
                    max={86400}
                    step={1440}
                    error={fieldErrors.total_minutes_to_simulate}
                  />
                  <ParameterField
                    label="Initial Tumor Radius"
                    unit="μm"
                    value={tumorRadius}
                    onChange={setTumorRadius}
                    slider
                    min={50}
                    max={500}
                    error={fieldErrors.initial_tumor_radius}
                  />
                </Card>
              </TabsContent>

              <TabsContent value="treatment" className="mt-0">
                <Card className="p-4 bg-card border-border">
                  <TreatmentTab doses={doses} onChange={setDoses} />
                </Card>
              </TabsContent>

              <TabsContent value="environment" className="mt-0 space-y-5">
                <Card className="p-4 space-y-5 bg-card border-border">
                  <ParameterField
                    label="Diffusion Coefficient (O₂)"
                    value={diffCoeff}
                    onChange={setDiffCoeff}
                    error={fieldErrors.diffusion_coefficient_oxygen}
                  />
                  <ParameterField
                    label="Boundary Oxygen"
                    unit="mmHg"
                    value={o2Ref}
                    onChange={setO2Ref}
                    slider
                    min={0}
                    max={100}
                    error={fieldErrors.oxygen_reference_level}
                  />
                  <ParameterField
                    label="Oxygen Saturation"
                    value={o2Sat}
                    onChange={setO2Sat}
                    slider
                    min={0}
                    max={100}
                    error={fieldErrors.oxygen_saturation}
                  />
                </Card>
              </TabsContent>

              <TabsContent value="cart" className="mt-0 space-y-5">
                <Card className="p-4 space-y-5 bg-card border-border">
                  <ParameterField
                    label="Chemotaxis Bias"
                    unit="0=random, 1=directed"
                    value={chemoBias}
                    onChange={setChemoBias}
                    slider
                    min={0}
                    max={1}
                    step={0.1}
                    error={fieldErrors.migration_bias_cart}
                  />
                  <ParameterField
                    label="Kill Rate (CAR-T)"
                    value={killRate}
                    onChange={setKillRate}
                    step={0.00001}
                    error={fieldErrors.kill_rate_cart}
                  />
                </Card>
              </TabsContent>
            </ScrollArea>
          </Tabs>
        </div>

        {/* Right: JSON Preview */}
        <div className="w-1/2 flex flex-col bg-card">
          <JsonPreview params={params} hasErrors={!validation.success} />
        </div>
      </div>
    </div>
  );
}
