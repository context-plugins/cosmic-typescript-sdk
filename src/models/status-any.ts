import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAny = {
  Published: "published",
  Draft: "draft",
  Any: "any",
} as const;
export type StatusAny = (typeof StatusAny)[keyof typeof StatusAny] | (string & {});

export const statusAnySchema: EnumSchema<StatusAny> = s.enumOf<StatusAny>(StatusAny);
