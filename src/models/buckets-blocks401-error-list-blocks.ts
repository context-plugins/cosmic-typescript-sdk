import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BucketsBlocks401ErrorListBlocks = {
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

const bucketsBlocks401ErrorListBlocksProperties: s.Shape<BucketsBlocks401ErrorListBlocks> = {
  status: s.int(),
  message: s.string(),
  documentation: s.optional(s.string()),
  hints: s.optional(s.array(s.string())),
  details: s.optional(s.array(s.record(s.string(), s.unknown()))),
};

export const bucketsBlocks401ErrorListBlocksInternalSchema: Schema<BucketsBlocks401ErrorListBlocks> =
  s.object<BucketsBlocks401ErrorListBlocks>(bucketsBlocks401ErrorListBlocksProperties, {
    additionalProperties: s.json(),
  });

export const bucketsBlocks401ErrorListBlocksSchema: Schema<BucketsBlocks401ErrorListBlocks> = s.lazySchema(
  () =>
    s.object<BucketsBlocks401ErrorListBlocks>(
      {
        ...bucketsBlocks401ErrorListBlocksProperties,
        documentation: s.optional(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
);
