import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BucketsObjectTypes500Error = {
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

const bucketsObjectTypes500ErrorProperties: s.Shape<BucketsObjectTypes500Error> = {
  status: s.int(),
  message: s.string(),
  documentation: s.optional(s.string()),
  hints: s.optional(s.array(s.string())),
  details: s.optional(s.array(s.record(s.string(), s.unknown()))),
};

export const bucketsObjectTypes500ErrorInternalSchema: Schema<BucketsObjectTypes500Error> =
  s.object<BucketsObjectTypes500Error>(bucketsObjectTypes500ErrorProperties, {
    additionalProperties: s.json(),
  });

export const bucketsObjectTypes500ErrorSchema: Schema<BucketsObjectTypes500Error> = s.lazySchema(() =>
  s.object<BucketsObjectTypes500Error>(
    {
      ...bucketsObjectTypes500ErrorProperties,
      documentation: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
