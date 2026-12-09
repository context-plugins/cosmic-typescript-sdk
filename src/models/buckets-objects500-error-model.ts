import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BucketsObjects500ErrorModel = {
  /** The HTTP status code, repeated in the body. */
  status: number;
  /** A human-readable explanation that tries to name the specific problem. */
  message: string;
  /**
   * Where to look for the correct usage. Present on the `Route not found` response returned for
   * unrecognized paths.
   */
  documentation?: string;
  /**
   * Recovery suggestions, such as the host that actually serves the requested path. Present on the
   * `Route not found` response returned for unrecognized paths.
   */
  hints?: string[];
  /** Per-field validation failures, when the error came from schema validation. */
  details?: Record<string, unknown>[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const bucketsObjects500ErrorModelProperties: s.Shape<BucketsObjects500ErrorModel> = {
  status: s.int(),
  message: s.string(),
  documentation: s.optional(s.string()),
  hints: s.optional(s.array(s.string())),
  details: s.optional(s.array(s.record(s.string(), s.unknown()))),
};

export const bucketsObjects500ErrorModelInternalSchema: Schema<BucketsObjects500ErrorModel> =
  s.object<BucketsObjects500ErrorModel>(bucketsObjects500ErrorModelProperties, {
    additionalProperties: s.json(),
  });

export const bucketsObjects500ErrorModelSchema: Schema<BucketsObjects500ErrorModel> = s.lazySchema(() =>
  s.object<BucketsObjects500ErrorModel>(
    {
      ...bucketsObjects500ErrorModelProperties,
      documentation: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
