import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Current setting for autotrack. */
export const Autotrack = {
  Required: "REQUIRED",
  Preferred: "PREFERRED",
  Removed: "REMOVED",
} as const;
export type Autotrack = (typeof Autotrack)[keyof typeof Autotrack] | (string & {});

export const autotrackSchema: EnumSchema<Autotrack> = s.enumOf<Autotrack>(Autotrack);
