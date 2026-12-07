import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { socketAddressSchema, type SocketAddress } from "./socket-address.js";

export type ConnectionDetails = {
  socketAddress: SocketAddress;
  /** Maximum transmission unit (MTU) size in bytes of a dataflow endpoint. */
  mtu?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionDetailsSchema: Schema<ConnectionDetails> = s.object<ConnectionDetails>(
  {
    socketAddress: socketAddressSchema,
    mtu: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
