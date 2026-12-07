import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SocketAddress = {
  /** Name of a socket address. */
  name: string;
  /** Port of a socket address. */
  port: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const socketAddressSchema: Schema<SocketAddress> = s.object<SocketAddress>(
  {
    name: s.string(),
    port: s.int(),
  },
  { additionalProperties: s.json() },
);
