import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import { blocksResponseSchema, type BlocksResponse } from "../models/blocks-response.js";
import {
  bucketsBlocks401ErrorListBlocksInternalSchema,
  type BucketsBlocks401ErrorListBlocks,
} from "../models/buckets-blocks401-error-list-blocks.js";
import {
  bucketsBlocks402ErrorListBlocksInternalSchema,
  type BucketsBlocks402ErrorListBlocks,
} from "../models/buckets-blocks402-error-list-blocks.js";
import {
  bucketsBlocks404ErrorListBlocksInternalSchema,
  type BucketsBlocks404ErrorListBlocks,
} from "../models/buckets-blocks404-error-list-blocks.js";
import {
  bucketsBlocks429ErrorListBlocksInternalSchema,
  type BucketsBlocks429ErrorListBlocks,
} from "../models/buckets-blocks429-error-list-blocks.js";
import {
  bucketsBlocks500ErrorListBlocksInternalSchema,
  type BucketsBlocks500ErrorListBlocks,
} from "../models/buckets-blocks500-error-list-blocks.js";
import type { Servers } from "../servers.js";

/**
 * Content Blocks configured on the Bucket.
 */
export class Blocks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * listBlocks
   *
   * @remarks
   * Retrieve the content Blocks configured on the Bucket. Returns an empty array when the Bucket
   * has none.
   *
   * @returns The Bucket's content Blocks.
   *
   * @throws {@link Blocks.ListBlocksError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link CosmicjsComError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listBlocks(
    request: Blocks.ListBlocksRequest,
    options?: RequestOptions,
  ): ApiPromise<BlocksResponse, Blocks.ListBlocksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/buckets/{slug}/blocks"),
        auth: this.#auth.readKey,
        pathParams: [{ name: "slug", value: request.slug, schema: s.string() }],
        query: [
          { name: "read_key", value: request.readKey, schema: s.optional(s.string()) },
          { name: "pretty", value: request.pretty, schema: s.defaulted(s.boolean(), false) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: blocksResponseSchema },
        errorFactory: Blocks.ListBlocksError,
      },
      options,
    );
  }
}

export namespace Blocks {
  export type ListBlocksRequest = {
    /** The Bucket slug. Found under Bucket > Settings in the dashboard. */
    slug: string;
    /** The Bucket read key. Required unless the Bucket has no read key configured. */
    readKey?: string;
    /**
     * Set to `true` to indent the JSON response for human reading. Increases response size.
     *
     * @default false
     */
    pretty?: boolean;
  };

  export class ListBlocksError extends ApiError {
    declare readonly payload:
      | Declared<"bucketsBlocks401ErrorListBlocks", BucketsBlocks401ErrorListBlocks>
      | Declared<"bucketsBlocks402ErrorListBlocks", BucketsBlocks402ErrorListBlocks>
      | Declared<"bucketsBlocks404ErrorListBlocks", BucketsBlocks404ErrorListBlocks>
      | Declared<"bucketsBlocks429ErrorListBlocks", BucketsBlocks429ErrorListBlocks>
      | Declared<"bucketsBlocks500ErrorListBlocks", BucketsBlocks500ErrorListBlocks>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBlocksError> = [
      {
        on: 401,
        kind: "bucketsBlocks401ErrorListBlocks",
        decode: { kind: "json", schema: bucketsBlocks401ErrorListBlocksInternalSchema },
      },
      {
        on: 402,
        kind: "bucketsBlocks402ErrorListBlocks",
        decode: { kind: "json", schema: bucketsBlocks402ErrorListBlocksInternalSchema },
      },
      {
        on: 404,
        kind: "bucketsBlocks404ErrorListBlocks",
        decode: { kind: "json", schema: bucketsBlocks404ErrorListBlocksInternalSchema },
      },
      {
        on: 429,
        kind: "bucketsBlocks429ErrorListBlocks",
        decode: { kind: "json", schema: bucketsBlocks429ErrorListBlocksInternalSchema },
      },
      {
        on: 500,
        kind: "bucketsBlocks500ErrorListBlocks",
        decode: { kind: "json", schema: bucketsBlocks500ErrorListBlocksInternalSchema },
      },
    ];
  }
}
