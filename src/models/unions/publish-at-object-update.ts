import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** UNIX millisecond timestamp. Send `null` to clear. */
export type PublishAtObjectUpdate = string | number;

export const publishAtObjectUpdateSchema: Schema<PublishAtObjectUpdate> = s.of<PublishAtObjectUpdate>(
  s.union([s.string(), s.float64()]),
);
