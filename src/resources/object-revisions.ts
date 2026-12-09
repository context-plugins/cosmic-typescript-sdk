import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  bucketsObjectsRevisionsRequestSchema,
  type BucketsObjectsRevisionsRequest,
} from "../models/buckets-objects-revisions-request.js";
import {
  bucketsObjectsRevisionsRevisionId400ErrorGetObjectRevisionInternalSchema,
  type BucketsObjectsRevisionsRevisionId400ErrorGetObjectRevision,
} from "../models/buckets-objects-revisions-revision-id400-error-get-object-revision.js";
import {
  bucketsObjectsRevisionsRevisionId401ErrorGetObjectRevisionInternalSchema,
  type BucketsObjectsRevisionsRevisionId401ErrorGetObjectRevision,
} from "../models/buckets-objects-revisions-revision-id401-error-get-object-revision.js";
import {
  bucketsObjectsRevisionsRevisionId402ErrorGetObjectRevisionInternalSchema,
  type BucketsObjectsRevisionsRevisionId402ErrorGetObjectRevision,
} from "../models/buckets-objects-revisions-revision-id402-error-get-object-revision.js";
import {
  bucketsObjectsRevisionsRevisionId404ErrorGetObjectRevisionInternalSchema,
  type BucketsObjectsRevisionsRevisionId404ErrorGetObjectRevision,
} from "../models/buckets-objects-revisions-revision-id404-error-get-object-revision.js";
import {
  bucketsObjectsRevisionsRevisionId429ErrorGetObjectRevisionInternalSchema,
  type BucketsObjectsRevisionsRevisionId429ErrorGetObjectRevision,
} from "../models/buckets-objects-revisions-revision-id429-error-get-object-revision.js";
import {
  bucketsObjectsRevisionsRevisionId500ErrorGetObjectRevisionInternalSchema,
  type BucketsObjectsRevisionsRevisionId500ErrorGetObjectRevision,
} from "../models/buckets-objects-revisions-revision-id500-error-get-object-revision.js";
import {
  bucketsObjectsRevisions400ErrorModelInternalSchema,
  type BucketsObjectsRevisions400ErrorModel,
} from "../models/buckets-objects-revisions400-error-model.js";
import {
  bucketsObjectsRevisions401ErrorModelInternalSchema,
  type BucketsObjectsRevisions401ErrorModel,
} from "../models/buckets-objects-revisions401-error-model.js";
import {
  bucketsObjectsRevisions402ErrorModelInternalSchema,
  type BucketsObjectsRevisions402ErrorModel,
} from "../models/buckets-objects-revisions402-error-model.js";
import {
  bucketsObjectsRevisions404ErrorModelInternalSchema,
  type BucketsObjectsRevisions404ErrorModel,
} from "../models/buckets-objects-revisions404-error-model.js";
import {
  bucketsObjectsRevisions429ErrorModelInternalSchema,
  type BucketsObjectsRevisions429ErrorModel,
} from "../models/buckets-objects-revisions429-error-model.js";
import {
  bucketsObjectsRevisions500ErrorModelInternalSchema,
  type BucketsObjectsRevisions500ErrorModel,
} from "../models/buckets-objects-revisions500-error-model.js";
import { revisionListResponseSchema, type RevisionListResponse } from "../models/revision-list-response.js";
import { revisionResponseSchema, type RevisionResponse } from "../models/revision-response.js";
import {
  sort1ListObjectRevisionsSchema,
  type Sort1ListObjectRevisions,
} from "../models/sort1-list-object-revisions.js";
import type { Servers } from "../servers.js";

/**
 * Revisions are the version history of an Object. They can be created and read, but never edited or
 * deleted.
 */
export class ObjectRevisions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * createObjectRevision
   *
   * @remarks
   * Create a new revision of an Object without publishing it. The revision is created with status
   * `draft`; publish it by updating the Object itself with `status: published`. Use this to stage
   * an edit for review rather than changing live content.
   *
   * @returns The created revision.
   *
   * @throws {@link ObjectRevisions.CreateObjectRevisionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link CosmicjsComError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createObjectRevision(
    request: ObjectRevisions.CreateObjectRevisionRequest,
    options?: RequestOptions,
  ): ApiPromise<RevisionResponse, ObjectRevisions.CreateObjectRevisionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/buckets/{slug}/objects/{object_id}/revisions"),
        auth: this.#auth.writeKey,
        pathParams: [
          { name: "slug", value: request.slug, schema: s.string() },
          { name: "object_id", value: request.objectId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: bucketsObjectsRevisionsRequestSchema },
      },
      {
        success: { kind: "json", schema: revisionResponseSchema },
        errorFactory: ObjectRevisions.CreateObjectRevisionError,
      },
      options,
    );
  }

  /**
   * getObjectRevision
   *
   * @remarks
   * Retrieve one revision of an Object by its id, including the `metadata` values as they were at
   * that point in history.
   *
   * @returns The requested revision.
   *
   * @throws {@link ObjectRevisions.GetObjectRevisionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link CosmicjsComError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getObjectRevision(
    request: ObjectRevisions.GetObjectRevisionRequest,
    options?: RequestOptions,
  ): ApiPromise<RevisionResponse, ObjectRevisions.GetObjectRevisionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/buckets/{slug}/objects/{object_id}/revisions/{revision_id}"),
        auth: this.#auth.readKey,
        pathParams: [
          { name: "slug", value: request.slug, schema: s.string() },
          { name: "object_id", value: request.objectId, schema: s.string() },
          { name: "revision_id", value: request.revisionId, schema: s.string() },
        ],
        query: [
          { name: "read_key", value: request.readKey, schema: s.optional(s.string()) },
          { name: "preview_token", value: request.previewToken, schema: s.optional(s.string()) },
          { name: "props", value: request.props, schema: s.optional(s.string()) },
          { name: "useCache", value: request.useCache, schema: s.defaulted(s.boolean(), true) },
          { name: "pretty", value: request.pretty, schema: s.defaulted(s.boolean(), false) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: revisionResponseSchema },
        errorFactory: ObjectRevisions.GetObjectRevisionError,
      },
      options,
    );
  }

  /**
   * listObjectRevisions
   *
   * @remarks
   * Retrieve the version history of an Object, newest first by default. Revisions are immutable.
   *
   * @returns The Object's revisions.
   *
   * @throws {@link ObjectRevisions.ListObjectRevisionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link CosmicjsComError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listObjectRevisions(
    request: ObjectRevisions.ListObjectRevisionsRequest,
    options?: RequestOptions,
  ): ApiPromise<RevisionListResponse, ObjectRevisions.ListObjectRevisionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/buckets/{slug}/objects/{object_id}/revisions"),
        auth: this.#auth.readKey,
        pathParams: [
          { name: "slug", value: request.slug, schema: s.string() },
          { name: "object_id", value: request.objectId, schema: s.string() },
        ],
        query: [
          { name: "read_key", value: request.readKey, schema: s.optional(s.string()) },
          { name: "preview_token", value: request.previewToken, schema: s.optional(s.string()) },
          { name: "props", value: request.props, schema: s.optional(s.string()) },
          {
            name: "sort",
            value: request.sort,
            schema: s.optional(s.lazy(() => sort1ListObjectRevisionsSchema)),
          },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 1000) },
          { name: "skip", value: request.skip, schema: s.defaulted(s.int(), 0) },
          { name: "useCache", value: request.useCache, schema: s.defaulted(s.boolean(), true) },
          { name: "pretty", value: request.pretty, schema: s.defaulted(s.boolean(), false) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: revisionListResponseSchema },
        errorFactory: ObjectRevisions.ListObjectRevisionsError,
      },
      options,
    );
  }
}

export namespace ObjectRevisions {
  export type CreateObjectRevisionRequest = {
    /** The Bucket slug. Found under Bucket > Settings in the dashboard. */
    slug: string;
    /** The Object id. */
    objectId: string;
    body: BucketsObjectsRevisionsRequest;
  };

  export class CreateObjectRevisionError extends ApiError {
    declare readonly payload:
      | Declared<"bucketsObjectsRevisions400ErrorModel", BucketsObjectsRevisions400ErrorModel>
      | Declared<"bucketsObjectsRevisions401ErrorModel", BucketsObjectsRevisions401ErrorModel>
      | Declared<"bucketsObjectsRevisions402ErrorModel", BucketsObjectsRevisions402ErrorModel>
      | Declared<"bucketsObjectsRevisions404ErrorModel", BucketsObjectsRevisions404ErrorModel>
      | Declared<"bucketsObjectsRevisions429ErrorModel", BucketsObjectsRevisions429ErrorModel>
      | Declared<"bucketsObjectsRevisions500ErrorModel", BucketsObjectsRevisions500ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateObjectRevisionError> = [
      {
        on: 400,
        kind: "bucketsObjectsRevisions400ErrorModel",
        decode: { kind: "json", schema: bucketsObjectsRevisions400ErrorModelInternalSchema },
      },
      {
        on: 401,
        kind: "bucketsObjectsRevisions401ErrorModel",
        decode: { kind: "json", schema: bucketsObjectsRevisions401ErrorModelInternalSchema },
      },
      {
        on: 402,
        kind: "bucketsObjectsRevisions402ErrorModel",
        decode: { kind: "json", schema: bucketsObjectsRevisions402ErrorModelInternalSchema },
      },
      {
        on: 404,
        kind: "bucketsObjectsRevisions404ErrorModel",
        decode: { kind: "json", schema: bucketsObjectsRevisions404ErrorModelInternalSchema },
      },
      {
        on: 429,
        kind: "bucketsObjectsRevisions429ErrorModel",
        decode: { kind: "json", schema: bucketsObjectsRevisions429ErrorModelInternalSchema },
      },
      {
        on: 500,
        kind: "bucketsObjectsRevisions500ErrorModel",
        decode: { kind: "json", schema: bucketsObjectsRevisions500ErrorModelInternalSchema },
      },
    ];
  }

  export type GetObjectRevisionRequest = {
    /** The Bucket slug. Found under Bucket > Settings in the dashboard. */
    slug: string;
    /** The Object id. */
    objectId: string;
    /** The revision id. */
    revisionId: string;
    /** The Bucket read key. Required unless the Bucket has no read key configured. */
    readKey?: string;
    /**
     * A short-lived JWT issued by the Cosmic dashboard (object editor > Preview). When present and
     * valid, the request is treated as `status=any` so the latest draft is returned. Bound to one
     * Bucket for one hour. Still requires `read_key`. Invalid or expired tokens return 401.
     */
    previewToken?: string;
    /**
     * Comma-separated list of properties to return, including nested metadata paths. Omit to return
     * everything. Narrowing `props` is the main way to keep responses under the 6 MB response cap
     * and to reduce latency.
     */
    props?: string;
    /**
     * Set to `false` to bypass the cache and read through to the database. Guarantees you see
     * writes you just made, at the cost of higher latency.
     *
     * @default true
     */
    useCache?: boolean;
    /**
     * Set to `true` to indent the JSON response for human reading. Increases response size.
     *
     * @default false
     */
    pretty?: boolean;
  };

  export class GetObjectRevisionError extends ApiError {
    declare readonly payload:
      | Declared<
          "bucketsObjectsRevisionsRevisionId400ErrorGetObjectRevision",
          BucketsObjectsRevisionsRevisionId400ErrorGetObjectRevision
        >
      | Declared<
          "bucketsObjectsRevisionsRevisionId401ErrorGetObjectRevision",
          BucketsObjectsRevisionsRevisionId401ErrorGetObjectRevision
        >
      | Declared<
          "bucketsObjectsRevisionsRevisionId402ErrorGetObjectRevision",
          BucketsObjectsRevisionsRevisionId402ErrorGetObjectRevision
        >
      | Declared<
          "bucketsObjectsRevisionsRevisionId404ErrorGetObjectRevision",
          BucketsObjectsRevisionsRevisionId404ErrorGetObjectRevision
        >
      | Declared<
          "bucketsObjectsRevisionsRevisionId429ErrorGetObjectRevision",
          BucketsObjectsRevisionsRevisionId429ErrorGetObjectRevision
        >
      | Declared<
          "bucketsObjectsRevisionsRevisionId500ErrorGetObjectRevision",
          BucketsObjectsRevisionsRevisionId500ErrorGetObjectRevision
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<GetObjectRevisionError> = [
      {
        on: 400,
        kind: "bucketsObjectsRevisionsRevisionId400ErrorGetObjectRevision",
        decode: {
          kind: "json",
          schema: bucketsObjectsRevisionsRevisionId400ErrorGetObjectRevisionInternalSchema,
        },
      },
      {
        on: 401,
        kind: "bucketsObjectsRevisionsRevisionId401ErrorGetObjectRevision",
        decode: {
          kind: "json",
          schema: bucketsObjectsRevisionsRevisionId401ErrorGetObjectRevisionInternalSchema,
        },
      },
      {
        on: 402,
        kind: "bucketsObjectsRevisionsRevisionId402ErrorGetObjectRevision",
        decode: {
          kind: "json",
          schema: bucketsObjectsRevisionsRevisionId402ErrorGetObjectRevisionInternalSchema,
        },
      },
      {
        on: 404,
        kind: "bucketsObjectsRevisionsRevisionId404ErrorGetObjectRevision",
        decode: {
          kind: "json",
          schema: bucketsObjectsRevisionsRevisionId404ErrorGetObjectRevisionInternalSchema,
        },
      },
      {
        on: 429,
        kind: "bucketsObjectsRevisionsRevisionId429ErrorGetObjectRevision",
        decode: {
          kind: "json",
          schema: bucketsObjectsRevisionsRevisionId429ErrorGetObjectRevisionInternalSchema,
        },
      },
      {
        on: 500,
        kind: "bucketsObjectsRevisionsRevisionId500ErrorGetObjectRevision",
        decode: {
          kind: "json",
          schema: bucketsObjectsRevisionsRevisionId500ErrorGetObjectRevisionInternalSchema,
        },
      },
    ];
  }

  export type ListObjectRevisionsRequest = {
    /** The Bucket slug. Found under Bucket > Settings in the dashboard. */
    slug: string;
    /** The Object id. */
    objectId: string;
    /** The Bucket read key. Required unless the Bucket has no read key configured. */
    readKey?: string;
    /**
     * A short-lived JWT issued by the Cosmic dashboard (object editor > Preview). When present and
     * valid, the request is treated as `status=any` so the latest draft is returned. Bound to one
     * Bucket for one hour. Still requires `read_key`. Invalid or expired tokens return 401.
     */
    previewToken?: string;
    /**
     * Comma-separated list of properties to return, including nested metadata paths. Omit to return
     * everything. Narrowing `props` is the main way to keep responses under the 6 MB response cap
     * and to reduce latency.
     */
    props?: string;
    /** Sort order. Prefix with `-` for descending. */
    sort?: Sort1ListObjectRevisions;
    /** Maximum number of results to return. @default 1000 */
    limit?: number;
    /**
     * Offset pagination: number of results to skip. Use `after` instead for large collections. Only
     * one of `skip` and `after` may be used.
     *
     * @default 0
     */
    skip?: number;
    /**
     * Set to `false` to bypass the cache and read through to the database. Guarantees you see
     * writes you just made, at the cost of higher latency.
     *
     * @default true
     */
    useCache?: boolean;
    /**
     * Set to `true` to indent the JSON response for human reading. Increases response size.
     *
     * @default false
     */
    pretty?: boolean;
  };

  export const listObjectRevisionsRequestSchema: Schema<ListObjectRevisionsRequest> = s.lazySchema(() =>
    s.object<ListObjectRevisionsRequest>({
      slug: s.string(),
      objectId: s.string(),
      readKey: s.optional(s.string()),
      previewToken: s.optional(s.string()),
      props: s.optional(s.string()),
      sort: s.optional(s.lazy(() => sort1ListObjectRevisionsSchema)),
      limit: s.defaulted(s.int().check(s.gte(1)), 1000),
      skip: s.defaulted(s.int().check(s.gte(0)), 0),
      useCache: s.defaulted(s.boolean(), true),
      pretty: s.defaulted(s.boolean(), false),
    }),
  );

  export class ListObjectRevisionsError extends ApiError {
    declare readonly payload:
      | Declared<"bucketsObjectsRevisions400ErrorModel", BucketsObjectsRevisions400ErrorModel>
      | Declared<"bucketsObjectsRevisions401ErrorModel", BucketsObjectsRevisions401ErrorModel>
      | Declared<"bucketsObjectsRevisions402ErrorModel", BucketsObjectsRevisions402ErrorModel>
      | Declared<"bucketsObjectsRevisions404ErrorModel", BucketsObjectsRevisions404ErrorModel>
      | Declared<"bucketsObjectsRevisions429ErrorModel", BucketsObjectsRevisions429ErrorModel>
      | Declared<"bucketsObjectsRevisions500ErrorModel", BucketsObjectsRevisions500ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListObjectRevisionsError> = [
      {
        on: 400,
        kind: "bucketsObjectsRevisions400ErrorModel",
        decode: { kind: "json", schema: bucketsObjectsRevisions400ErrorModelInternalSchema },
      },
      {
        on: 401,
        kind: "bucketsObjectsRevisions401ErrorModel",
        decode: { kind: "json", schema: bucketsObjectsRevisions401ErrorModelInternalSchema },
      },
      {
        on: 402,
        kind: "bucketsObjectsRevisions402ErrorModel",
        decode: { kind: "json", schema: bucketsObjectsRevisions402ErrorModelInternalSchema },
      },
      {
        on: 404,
        kind: "bucketsObjectsRevisions404ErrorModel",
        decode: { kind: "json", schema: bucketsObjectsRevisions404ErrorModelInternalSchema },
      },
      {
        on: 429,
        kind: "bucketsObjectsRevisions429ErrorModel",
        decode: { kind: "json", schema: bucketsObjectsRevisions429ErrorModelInternalSchema },
      },
      {
        on: 500,
        kind: "bucketsObjectsRevisions500ErrorModel",
        decode: { kind: "json", schema: bucketsObjectsRevisions500ErrorModelInternalSchema },
      },
    ];
  }
}
