import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AntennaListItem = {
  /** Name of the ground station the antenna is associated with. */
  groundStationName: string;
  /** Name of the antenna. */
  antennaName: string;
  /** Region of the antenna. */
  region: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const antennaListItemSchema: Schema<AntennaListItem> = s.object<AntennaListItem>(
  {
    groundStationName: s.string(),
    antennaName: s.string(),
    region: s.string(),
  },
  { additionalProperties: s.json() },
);
