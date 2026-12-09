import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mediaMediaResponseInternalSchema,
  mediaMediaResponseSchema,
  type MediaMediaResponse,
} from "./media-media-response.js";

export type MediaResponse = {
  media: MediaMediaResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const mediaResponseProperties: s.Shape<MediaResponse> = {
  media: mediaMediaResponseInternalSchema,
};

export const mediaResponseInternalSchema: Schema<MediaResponse> = s.object<MediaResponse>(
  mediaResponseProperties,
  { additionalProperties: s.json() },
);

export const mediaResponseSchema: Schema<MediaResponse> = s.lazySchema(() =>
  s.object<MediaResponse>(
    {
      ...mediaResponseProperties,
      media: mediaMediaResponseSchema,
    },
    { additionalProperties: s.json() },
  ),
);
