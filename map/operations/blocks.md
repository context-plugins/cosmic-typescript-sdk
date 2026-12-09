<!-- Generated file — do not edit; regenerated with the SDK. -->

# Blocks — operations

Accessor: `client.blocks` · Source: `src/resources/blocks.ts` · 1 operation · Request and error types: namespace `Blocks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `cosmicjs-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listBlocks

- **Signature**: `listBlocks(request: Blocks.ListBlocksRequest, options?: RequestOptions): ApiPromise<BlocksResponse, Blocks.ListBlocksError>`
- **Wire**: `GET /buckets/{slug}/blocks`
- **Auth**: `readKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BlocksResponse`
- **Error**: `CosmicjsComError` with `kind: "api"`, an instance of `Blocks.ListBlocksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"bucketsBlocks401ErrorListBlocks"` [401] `BucketsBlocks401ErrorListBlocks` · `"bucketsBlocks402ErrorListBlocks"` [402] `BucketsBlocks402ErrorListBlocks` · `"bucketsBlocks404ErrorListBlocks"` [404] `BucketsBlocks404ErrorListBlocks` · `"bucketsBlocks429ErrorListBlocks"` [429] `BucketsBlocks429ErrorListBlocks` · `"bucketsBlocks500ErrorListBlocks"` [500] `BucketsBlocks500ErrorListBlocks` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Blocks.ListBlocksRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `slug` | `path` | — | `string` | yes | — |
| `readKey` | `query` | `read_key` | `string` | no | — |
| `pretty` | `query` | — | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `BlocksResponse` | `blocksResponseSchema` | `src/models/blocks-response.ts` |
| `BucketsBlocks401ErrorListBlocks` | `bucketsBlocks401ErrorListBlocksSchema` | `src/models/buckets-blocks401-error-list-blocks.ts` |
| `BucketsBlocks402ErrorListBlocks` | `bucketsBlocks402ErrorListBlocksSchema` | `src/models/buckets-blocks402-error-list-blocks.ts` |
| `BucketsBlocks404ErrorListBlocks` | `bucketsBlocks404ErrorListBlocksSchema` | `src/models/buckets-blocks404-error-list-blocks.ts` |
| `BucketsBlocks429ErrorListBlocks` | `bucketsBlocks429ErrorListBlocksSchema` | `src/models/buckets-blocks429-error-list-blocks.ts` |
| `BucketsBlocks500ErrorListBlocks` | `bucketsBlocks500ErrorListBlocksSchema` | `src/models/buckets-blocks500-error-list-blocks.ts` |

