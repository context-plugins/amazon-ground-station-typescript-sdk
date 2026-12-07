import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { socketAddressSchema, type SocketAddress } from "./socket-address.js";
import {
  statusAwsGroundStationContactApiSchema,
  type StatusAwsGroundStationContactApi,
} from "./status-aws-ground-station-contact-api.js";

export type DataflowEndpoint = {
  /** Name of a dataflow endpoint. */
  name?: string;
  address?: SocketAddress;
  /** Status of a dataflow endpoint. */
  status?: StatusAwsGroundStationContactApi;
  /** Maximum transmission unit (MTU) size in bytes of a dataflow endpoint. */
  mtu?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataflowEndpointSchema: Schema<DataflowEndpoint> = s.object<DataflowEndpoint>(
  {
    name: s.optional(s.string()),
    address: s.optional(s.lazy(() => socketAddressSchema)),
    status: s.optional(s.lazy(() => statusAwsGroundStationContactApiSchema)),
    mtu: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
