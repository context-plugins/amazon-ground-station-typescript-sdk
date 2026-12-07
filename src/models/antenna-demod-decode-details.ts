import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AntennaDemodDecodeDetails = {
  /** Name of an antenna demod decode output node used in a contact. */
  outputNode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const antennaDemodDecodeDetailsSchema: Schema<AntennaDemodDecodeDetails> =
  s.object<AntennaDemodDecodeDetails>(
    {
      outputNode: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
