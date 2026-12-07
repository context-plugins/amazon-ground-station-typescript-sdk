import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of maintenance. */
export const MaintenanceType = {
  Planned: "PLANNED",
  Unplanned: "UNPLANNED",
} as const;
export type MaintenanceType = (typeof MaintenanceType)[keyof typeof MaintenanceType] | (string & {});

export const maintenanceTypeSchema: EnumSchema<MaintenanceType> = s.enumOf<MaintenanceType>(MaintenanceType);
