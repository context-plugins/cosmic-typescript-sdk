import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operationSchema, type Operation } from "./operation.js";

export type BucketsObjectsBatchResponse = {
  operations: Operation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketsObjectsBatchResponseSchema: Schema<BucketsObjectsBatchResponse> =
  s.object<BucketsObjectsBatchResponse>(
    {
      operations: s.array(s.lazy(() => operationSchema)),
    },
    { additionalProperties: s.json() },
  );
