import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Frequency units. */
export const Units = {
  GHz: "GHz",
  MHz: "MHz",
  KHz: "kHz",
} as const;
export type Units = (typeof Units)[keyof typeof Units] | (string & {});

export const unitsSchema: EnumSchema<Units> = s.enumOf<Units>(Units);
