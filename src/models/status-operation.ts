import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusOperation = {
  Success: "success",
  Error: "error",
} as const;
export type StatusOperation = (typeof StatusOperation)[keyof typeof StatusOperation] | (string & {});

export const statusOperationSchema: EnumSchema<StatusOperation> = s.enumOf<StatusOperation>(StatusOperation);
