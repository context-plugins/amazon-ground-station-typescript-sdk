import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecurityDetails = {
  /**
   * A list of subnets where AWS Ground Station places elastic network interfaces to send streams to
   * your instances.
   */
  subnetIds: string[];
  /** The security groups to attach to the elastic network interfaces. */
  securityGroupIds: string[];
  /** ARN to a role needed for connecting streams to your instances. */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityDetailsSchema: Schema<SecurityDetails> = s.object<SecurityDetails>(
  {
    subnetIds: s.array(s.string()),
    securityGroupIds: s.array(s.string()),
    roleArn: s.string(),
  },
  { additionalProperties: s.json() },
);
