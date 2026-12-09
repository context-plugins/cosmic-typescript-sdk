import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OpenapiJsonResponseGetOpenApiSpec = {
  openapi: string;
  info: Record<string, unknown>;
  paths: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const openapiJsonResponseGetOpenApiSpecSchema: Schema<OpenapiJsonResponseGetOpenApiSpec> =
  s.object<OpenapiJsonResponseGetOpenApiSpec>(
    {
      openapi: s.string(),
      info: s.record(s.string(), s.unknown()),
      paths: s.record(s.string(), s.unknown()),
    },
    { additionalProperties: s.json() },
  );
