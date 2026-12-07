import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DemodulationConfig = {
  /** Unvalidated JSON of a demodulation Config. */
  unvalidatedJson: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const demodulationConfigSchema: Schema<DemodulationConfig> = s.object<DemodulationConfig>(
  {
    unvalidatedJson: s.string(),
    _keysMap: {
      unvalidatedJson: "unvalidatedJSON",
    },
  },
  { additionalProperties: s.json() },
);
