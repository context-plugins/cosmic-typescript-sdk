import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BucketsObjectsRevisionsRevisionId400Error = {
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

const bucketsObjectsRevisionsRevisionId400ErrorProperties: s.Shape<BucketsObjectsRevisionsRevisionId400Error> =
  {
    status: s.int(),
    message: s.string(),
    documentation: s.optional(s.string()),
    hints: s.optional(s.array(s.string())),
    details: s.optional(s.array(s.record(s.string(), s.unknown()))),
  };

export const bucketsObjectsRevisionsRevisionId400ErrorInternalSchema: Schema<BucketsObjectsRevisionsRevisionId400Error> =
  s.object<BucketsObjectsRevisionsRevisionId400Error>(bucketsObjectsRevisionsRevisionId400ErrorProperties, {
    additionalProperties: s.json(),
  });

export const bucketsObjectsRevisionsRevisionId400ErrorSchema: Schema<BucketsObjectsRevisionsRevisionId400Error> =
  s.lazySchema(() =>
    s.object<BucketsObjectsRevisionsRevisionId400Error>(
      {
        ...bucketsObjectsRevisionsRevisionId400ErrorProperties,
        documentation: s.optional(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );
