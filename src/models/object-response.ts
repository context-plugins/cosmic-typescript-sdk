import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { objectVariantUsqyhxSchema, type ObjectVariantUsqyhx } from "./object-variant-usqyhx.js";

export type ObjectResponse = {
  object: ObjectVariantUsqyhx;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const objectResponseSchema: Schema<ObjectResponse> = s.object<ObjectResponse>(
  {
    object: objectVariantUsqyhxSchema,
  },
  { additionalProperties: s.json() },
);
