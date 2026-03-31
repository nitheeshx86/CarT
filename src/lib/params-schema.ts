import { z } from "zod";

export const paramsSchema = z.object({
  seed: z.number().int().min(0, "Seed must be non-negative"),
  total_minutes_to_simulate: z.number().int().min(1440).max(86400),
  initial_tumor_radius: z.number().min(50).max(500),
  treatment: z.record(z.string(), z.number().int().min(0)),
  diffusion_coefficient_oxygen: z.number().min(0, "Must be non-negative"),
  oxygen_reference_level: z.number().min(0).max(100),
  oxygen_saturation: z.number().min(0).max(100),
  migration_bias_cart: z.number().min(0).max(1),
  kill_rate_cart: z.number().min(0, "Must be non-negative"),
});

export type ParamsConfig = z.infer<typeof paramsSchema>;

export const defaultParams: ParamsConfig = {
  seed: 1,
  total_minutes_to_simulate: 43200,
  initial_tumor_radius: 150,
  treatment: { "0": 3957, "8": 3957 },
  diffusion_coefficient_oxygen: 100000,
  oxygen_reference_level: 38,
  oxygen_saturation: 30,
  migration_bias_cart: 0.5,
  kill_rate_cart: 0.06667,
};

export interface TreatmentDose {
  id: string;
  day: number;
  cells: number;
}
