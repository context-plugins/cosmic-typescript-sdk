import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BucketsMediaResponse = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketsMediaResponseSchema: Schema<BucketsMediaResponse> = s.object<BucketsMediaResponse>(
  {
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
