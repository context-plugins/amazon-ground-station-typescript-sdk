import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DecodeConfig = {
  /** Unvalidated JSON of a decode Config. */
  unvalidatedJson: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const decodeConfigSchema: Schema<DecodeConfig> = s.object<DecodeConfig>(
  {
    unvalidatedJson: s.string(),
    _keysMap: {
      unvalidatedJson: "unvalidatedJSON",
    },
  },
  { additionalProperties: s.json() },
);
