import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BucketsObjectTypesResponse = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketsObjectTypesResponseSchema: Schema<BucketsObjectTypesResponse> =
  s.object<BucketsObjectTypesResponse>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
