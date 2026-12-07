import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { maintenanceTypeSchema, type MaintenanceType } from "./maintenance-type.js";

export type MaintenanceReservationDetails = {
  /** Type of maintenance. */
  maintenanceType: MaintenanceType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const maintenanceReservationDetailsSchema: Schema<MaintenanceReservationDetails> =
  s.object<MaintenanceReservationDetails>(
    {
      maintenanceType: maintenanceTypeSchema,
    },
    { additionalProperties: s.json() },
  );
