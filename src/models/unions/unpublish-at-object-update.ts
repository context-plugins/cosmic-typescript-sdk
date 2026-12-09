import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** UNIX millisecond timestamp. Send `null` to clear. */
export type UnpublishAtObjectUpdate = unknown;

export const unpublishAtObjectUpdateSchema: Schema<UnpublishAtObjectUpdate> = s.of<UnpublishAtObjectUpdate>(
  s.union([s.string(), s.float64(), s.unknown()]),
);
