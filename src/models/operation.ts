import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { methodSchema, type Method } from "./method.js";
import { objectVariantUsqyhxSchema, type ObjectVariantUsqyhx } from "./object-variant-usqyhx.js";
import { status3Schema, type Status3 } from "./status3.js";

export type Operation = {
  method?: Method;
  status?: Status3;
  object?: ObjectVariantUsqyhx;
  /** Present on deletes and on failures. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const operationSchema: Schema<Operation> = s.object<Operation>(
  {
    method: s.optional(s.lazy(() => methodSchema)),
    status: s.optional(s.lazy(() => status3Schema)),
    object: s.optional(s.lazy(() => objectVariantUsqyhxSchema)),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
