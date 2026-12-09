import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  revisionRevisionResponseSchema,
  type RevisionRevisionResponse,
} from "./revision-revision-response.js";

export type RevisionResponse = {
  revision: RevisionRevisionResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const revisionResponseSchema: Schema<RevisionResponse> = s.object<RevisionResponse>(
  {
    revision: revisionRevisionResponseSchema,
  },
  { additionalProperties: s.json() },
);
