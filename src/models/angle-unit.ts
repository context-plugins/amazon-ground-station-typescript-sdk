import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The unit of measure for azimuth and elevation angles. All angles in all segments must use the
 * same unit.
 */
export const AngleUnit = {
  DegreeAngle: "DEGREE_ANGLE",
  Radian: "RADIAN",
} as const;
export type AngleUnit = (typeof AngleUnit)[keyof typeof AngleUnit] | (string & {});

export const angleUnitSchema: EnumSchema<AngleUnit> = s.enumOf<AngleUnit>(AngleUnit);
