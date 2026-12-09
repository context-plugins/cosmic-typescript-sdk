import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** UNIX millisecond timestamp for scheduled unpublishing. */
export type UnpublishAtObject = unknown;

export const unpublishAtObjectSchema: Schema<UnpublishAtObject> = s.of<UnpublishAtObject>(
  s.union([s.string(), s.float64(), s.unknown()]),
);
