import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  objectTypeObjectTypeResponseSchema,
  type ObjectTypeObjectTypeResponse,
} from "./object-type-object-type-response.js";

export type ObjectTypeResponse = {
  objectType: ObjectTypeObjectTypeResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const objectTypeResponseSchema: Schema<ObjectTypeResponse> = s.object<ObjectTypeResponse>(
  {
    objectType: objectTypeObjectTypeResponseSchema,
    _keysMap: {
      objectType: "object_type",
    },
  },
  { additionalProperties: s.json() },
);
