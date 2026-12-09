import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BucketsObjectTypes404ErrorModel = {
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

const bucketsObjectTypes404ErrorModelProperties: s.Shape<BucketsObjectTypes404ErrorModel> = {
  status: s.int(),
  message: s.string(),
  documentation: s.optional(s.string()),
  hints: s.optional(s.array(s.string())),
  details: s.optional(s.array(s.record(s.string(), s.unknown()))),
};

export const bucketsObjectTypes404ErrorModelInternalSchema: Schema<BucketsObjectTypes404ErrorModel> =
  s.object<BucketsObjectTypes404ErrorModel>(bucketsObjectTypes404ErrorModelProperties, {
    additionalProperties: s.json(),
  });

export const bucketsObjectTypes404ErrorModelSchema: Schema<BucketsObjectTypes404ErrorModel> = s.lazySchema(
  () =>
    s.object<BucketsObjectTypes404ErrorModel>(
      {
        ...bucketsObjectTypes404ErrorModelProperties,
        documentation: s.optional(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
);
