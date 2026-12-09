import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BucketsObjectsResponse = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketsObjectsResponseSchema: Schema<BucketsObjectsResponse> = s.object<BucketsObjectsResponse>(
  {
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
