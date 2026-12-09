import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchOperationSchema, type BatchOperation } from "./batch-operation.js";

export type BatchRequest = {
  operations: BatchOperation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const batchRequestProperties: s.Shape<BatchRequest> = {
  operations: s.array(s.lazy(() => batchOperationSchema)),
};

export const batchRequestInternalSchema: Schema<BatchRequest> = s.object<BatchRequest>(
  batchRequestProperties,
  { additionalProperties: s.json() },
);

export const batchRequestSchema: Schema<BatchRequest> = s.lazySchema(() =>
  s.object<BatchRequest>(
    {
      ...batchRequestProperties,
      operations: s.array(s.lazy(() => batchOperationSchema)).check(s.minLength(1), s.maxLength(25)),
    },
    { additionalProperties: s.json() },
  ),
);
