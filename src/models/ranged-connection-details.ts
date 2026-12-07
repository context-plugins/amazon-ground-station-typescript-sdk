import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rangedSocketAddressSchema, type RangedSocketAddress } from "./ranged-socket-address.js";

export type RangedConnectionDetails = {
  socketAddress: RangedSocketAddress;
  /** Maximum transmission unit (MTU) size in bytes of a dataflow endpoint. */
  mtu?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rangedConnectionDetailsSchema: Schema<RangedConnectionDetails> =
  s.object<RangedConnectionDetails>(
    {
      socketAddress: rangedSocketAddressSchema,
      mtu: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
