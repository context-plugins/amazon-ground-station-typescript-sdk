import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UplinkEchoConfig = {
  /** Whether or not an uplink Config is enabled. */
  enabled: boolean;
  /** ARN of an uplink Config. */
  antennaUplinkConfigArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uplinkEchoConfigSchema: Schema<UplinkEchoConfig> = s.object<UplinkEchoConfig>(
  {
    enabled: s.boolean(),
    antennaUplinkConfigArn: s.string(),
  },
  { additionalProperties: s.json() },
);
