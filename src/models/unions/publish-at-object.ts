import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** UNIX millisecond timestamp for scheduled publishing. */
export type PublishAtObject = unknown;

export const publishAtObjectSchema: Schema<PublishAtObject> = s.of<PublishAtObject>(
  s.union([s.string(), s.float64(), s.unknown()]),
);
