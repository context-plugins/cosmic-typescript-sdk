import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BucketsObjects500Error = {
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

const bucketsObjects500ErrorProperties: s.Shape<BucketsObjects500Error> = {
  status: s.int(),
  message: s.string(),
  documentation: s.optional(s.string()),
  hints: s.optional(s.array(s.string())),
  details: s.optional(s.array(s.record(s.string(), s.unknown()))),
};

export const bucketsObjects500ErrorInternalSchema: Schema<BucketsObjects500Error> =
  s.object<BucketsObjects500Error>(bucketsObjects500ErrorProperties, { additionalProperties: s.json() });

export const bucketsObjects500ErrorSchema: Schema<BucketsObjects500Error> = s.lazySchema(() =>
  s.object<BucketsObjects500Error>(
    {
      ...bucketsObjects500ErrorProperties,
      documentation: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
