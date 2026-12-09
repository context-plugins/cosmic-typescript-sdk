import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";
import {
  publishAtObjectUpdateSchema,
  type PublishAtObjectUpdate,
} from "./unions/publish-at-object-update.js";
import {
  unpublishAtObjectUpdateSchema,
  type UnpublishAtObjectUpdate,
} from "./unions/unpublish-at-object-update.js";

export type BucketsObjectsRequestUpdateObject = {
  title?: string;
  slug?: string;
  status?: Status;
  /**
   * @deprecated
   */
  content?: string;
  /**
   * Values of the Metafields defined on the Object type, keyed by Metafield `key`.
   *
   * The value shape follows the Metafield type, and differs between write and read for two of them:
   *
   * - Text, textarea, markdown, and HTML Metafields are strings. Number Metafields are numbers,
   *   switches are booleans, dates are ISO 8601 strings.
   * - Object Relationship Metafields are written as an Object `id` string (or an array of ids for
   *   the multiple variant) and returned as a nested Object (or array of Objects) once `depth` is
   *   at least 1.
   * - File and Image Metafields are written as a media `name` string (or an array of names) and
   *   returned as an object with `url` and `imgix_url`, plus `alt_text`, `width`, and `height` when
   *   requested via `props`.
   * - Repeater Metafields are arrays of objects keyed by the child Metafield keys.
   */
  metadata?: Record<string, unknown>;
  /** Media `name`. */
  thumbnail?: string;
  locale?: string;
  /** UNIX millisecond timestamp. Send `null` to clear. */
  publishAt?: PublishAtObjectUpdate;
  /** UNIX millisecond timestamp. Send `null` to clear. */
  unpublishAt?: UnpublishAtObjectUpdate;
  triggerWebhook?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketsObjectsRequestUpdateObjectSchema: Schema<BucketsObjectsRequestUpdateObject> =
  s.object<BucketsObjectsRequestUpdateObject>(
    {
      title: s.optional(s.string()),
      slug: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusSchema)),
      content: s.optional(s.string()),
      metadata: s.optional(s.record(s.string(), s.unknown())),
      thumbnail: s.optional(s.string()),
      locale: s.optional(s.string()),
      publishAt: s.optional(s.lazy(() => publishAtObjectUpdateSchema)),
      unpublishAt: s.optional(s.lazy(() => unpublishAtObjectUpdateSchema)),
      triggerWebhook: s.optional(s.boolean()),
      _keysMap: {
        publishAt: "publish_at",
        unpublishAt: "unpublish_at",
        triggerWebhook: "trigger_webhook",
      },
    },
    { additionalProperties: s.json() },
  );
