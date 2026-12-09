<!-- Generated file — do not edit; regenerated with the SDK. -->

# MediaApi — operations

Accessor: `client.mediaApi` · Source: `src/resources/media-api.ts` · 4 operations · Request and error types: namespace `MediaApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `cosmicjs-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteMedia

- **Signature**: `deleteMedia(request: MediaApi.DeleteMediaRequest, options?: RequestOptions): ApiPromise<BucketsMediaResponse, MediaApi.DeleteMediaError>`
- **Wire**: `DELETE /buckets/{slug}/media/{media_id}`
- **Auth**: `writeKey`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BucketsMediaResponse`
- **Error**: `CosmicjsComError` with `kind: "api"`, an instance of `MediaApi.DeleteMediaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"bucketsMedia401ErrorModel"` [401] `BucketsMedia401ErrorModel` · `"bucketsMedia402ErrorModel"` [402] `BucketsMedia402ErrorModel` · `"bucketsMedia404ErrorModel"` [404] `BucketsMedia404ErrorModel` · `"bucketsMedia429ErrorModel"` [429] `BucketsMedia429ErrorModel` · `"bucketsMedia500ErrorModel"` [500] `BucketsMedia500ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MediaApi.DeleteMediaRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `slug` | `path` | — | `string` | yes | — |
| `mediaId` | `path` | `media_id` | `string` | yes | — |
| `triggerWebhook` | `query` | `trigger_webhook` | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `BucketsMediaResponse` | `bucketsMediaResponseSchema` | `src/models/buckets-media-response.ts` |
| `BucketsMedia401ErrorModel` | `bucketsMedia401ErrorModelSchema` | `src/models/buckets-media401-error-model.ts` |
| `BucketsMedia402ErrorModel` | `bucketsMedia402ErrorModelSchema` | `src/models/buckets-media402-error-model.ts` |
| `BucketsMedia404ErrorModel` | `bucketsMedia404ErrorModelSchema` | `src/models/buckets-media404-error-model.ts` |
| `BucketsMedia429ErrorModel` | `bucketsMedia429ErrorModelSchema` | `src/models/buckets-media429-error-model.ts` |
| `BucketsMedia500ErrorModel` | `bucketsMedia500ErrorModelSchema` | `src/models/buckets-media500-error-model.ts` |

### getMedia

- **Signature**: `getMedia(request: MediaApi.GetMediaRequest, options?: RequestOptions): ApiPromise<MediaResponse, MediaApi.GetMediaError>`
- **Wire**: `GET /buckets/{slug}/media/{media_id}`
- **Auth**: `readKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `MediaResponse`
- **Error**: `CosmicjsComError` with `kind: "api"`, an instance of `MediaApi.GetMediaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"bucketsMedia400ErrorModel"` [400] `BucketsMedia400ErrorModel` · `"bucketsMedia401ErrorModel"` [401] `BucketsMedia401ErrorModel` · `"bucketsMedia402ErrorModel"` [402] `BucketsMedia402ErrorModel` · `"bucketsMedia404ErrorModel"` [404] `BucketsMedia404ErrorModel` · `"bucketsMedia429ErrorModel"` [429] `BucketsMedia429ErrorModel` · `"bucketsMedia500ErrorModel"` [500] `BucketsMedia500ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MediaApi.GetMediaRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `slug` | `path` | — | `string` | yes | — |
| `mediaId` | `path` | `media_id` | `string` | yes | — |
| `readKey` | `query` | `read_key` | `string` | no | — |
| `props` | `query` | — | `string` | no | — |
| `useCache` | `query` | — | `boolean` | no | `true` |
| `pretty` | `query` | — | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `MediaResponse` | `mediaResponseSchema` | `src/models/media-response.ts` |
| `BucketsMedia400ErrorModel` | `bucketsMedia400ErrorModelSchema` | `src/models/buckets-media400-error-model.ts` |
| `BucketsMedia401ErrorModel` | `bucketsMedia401ErrorModelSchema` | `src/models/buckets-media401-error-model.ts` |
| `BucketsMedia402ErrorModel` | `bucketsMedia402ErrorModelSchema` | `src/models/buckets-media402-error-model.ts` |
| `BucketsMedia404ErrorModel` | `bucketsMedia404ErrorModelSchema` | `src/models/buckets-media404-error-model.ts` |
| `BucketsMedia429ErrorModel` | `bucketsMedia429ErrorModelSchema` | `src/models/buckets-media429-error-model.ts` |
| `BucketsMedia500ErrorModel` | `bucketsMedia500ErrorModelSchema` | `src/models/buckets-media500-error-model.ts` |

### listMedia

- **Signature**: `listMedia(request: MediaApi.ListMediaRequest, options?: RequestOptions): ApiPromise<MediaListResponse, MediaApi.ListMediaError>`
- **Wire**: `GET /buckets/{slug}/media`
- **Auth**: `readKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `MediaListResponse`
- **Error**: `CosmicjsComError` with `kind: "api"`, an instance of `MediaApi.ListMediaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"bucketsMedia400ErrorModel"` [400] `BucketsMedia400ErrorModel` · `"bucketsMedia401ErrorModel"` [401] `BucketsMedia401ErrorModel` · `"bucketsMedia402ErrorModel"` [402] `BucketsMedia402ErrorModel` · `"bucketsMedia404ErrorModel"` [404] `BucketsMedia404ErrorModel` · `"bucketsMedia413ErrorListMedia"` [413] `BucketsMedia413ErrorListMedia` · `"bucketsMedia429ErrorModel"` [429] `BucketsMedia429ErrorModel` · `"bucketsMedia500ErrorModel"` [500] `BucketsMedia500ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MediaApi.ListMediaRequest` (9):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `slug` | `path` | — | `string` | yes | — |
| `readKey` | `query` | `read_key` | `string` | no | — |
| `query` | `query` | — | `string` | no | — |
| `props` | `query` | — | `string` | no | — |
| `sort` | `query` | — | `SortListMedia` | no | — |
| `limit` | `query` | — | `number` | no | `1000` |
| `skip` | `query` | — | `number` | no | `0` |
| `useCache` | `query` | — | `boolean` | no | `true` |
| `pretty` | `query` | — | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `SortListMedia` | `sortListMediaSchema` | `src/models/sort-list-media.ts` |
| `MediaListResponse` | `mediaListResponseSchema` | `src/models/media-list-response.ts` |
| `BucketsMedia400ErrorModel` | `bucketsMedia400ErrorModelSchema` | `src/models/buckets-media400-error-model.ts` |
| `BucketsMedia401ErrorModel` | `bucketsMedia401ErrorModelSchema` | `src/models/buckets-media401-error-model.ts` |
| `BucketsMedia402ErrorModel` | `bucketsMedia402ErrorModelSchema` | `src/models/buckets-media402-error-model.ts` |
| `BucketsMedia404ErrorModel` | `bucketsMedia404ErrorModelSchema` | `src/models/buckets-media404-error-model.ts` |
| `BucketsMedia413ErrorListMedia` | `bucketsMedia413ErrorListMediaSchema` | `src/models/buckets-media413-error-list-media.ts` |
| `BucketsMedia429ErrorModel` | `bucketsMedia429ErrorModelSchema` | `src/models/buckets-media429-error-model.ts` |
| `BucketsMedia500ErrorModel` | `bucketsMedia500ErrorModelSchema` | `src/models/buckets-media500-error-model.ts` |

### updateMedia

- **Signature**: `updateMedia(request: MediaApi.UpdateMediaRequest, options?: RequestOptions): ApiPromise<MediaResponse, MediaApi.UpdateMediaError>`
- **Wire**: `PATCH /buckets/{slug}/media/{media_id}`
- **Auth**: `writeKey`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `MediaResponse`
- **Error**: `CosmicjsComError` with `kind: "api"`, an instance of `MediaApi.UpdateMediaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"bucketsMedia400ErrorModel"` [400] `BucketsMedia400ErrorModel` · `"bucketsMedia401ErrorModel"` [401] `BucketsMedia401ErrorModel` · `"bucketsMedia402ErrorModel"` [402] `BucketsMedia402ErrorModel` · `"bucketsMedia404ErrorModel"` [404] `BucketsMedia404ErrorModel` · `"bucketsMedia429ErrorModel"` [429] `BucketsMedia429ErrorModel` · `"bucketsMedia500ErrorModel"` [500] `BucketsMedia500ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MediaApi.UpdateMediaRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `slug` | `path` | — | `string` | yes |
| `mediaId` | `path` | `media_id` | `string` | yes |
| `body` | `body` | — | `BucketsMediaRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BucketsMediaRequest` | `bucketsMediaRequestSchema` | `src/models/buckets-media-request.ts` |
| `MediaResponse` | `mediaResponseSchema` | `src/models/media-response.ts` |
| `BucketsMedia400ErrorModel` | `bucketsMedia400ErrorModelSchema` | `src/models/buckets-media400-error-model.ts` |
| `BucketsMedia401ErrorModel` | `bucketsMedia401ErrorModelSchema` | `src/models/buckets-media401-error-model.ts` |
| `BucketsMedia402ErrorModel` | `bucketsMedia402ErrorModelSchema` | `src/models/buckets-media402-error-model.ts` |
| `BucketsMedia404ErrorModel` | `bucketsMedia404ErrorModelSchema` | `src/models/buckets-media404-error-model.ts` |
| `BucketsMedia429ErrorModel` | `bucketsMedia429ErrorModelSchema` | `src/models/buckets-media429-error-model.ts` |
| `BucketsMedia500ErrorModel` | `bucketsMedia500ErrorModelSchema` | `src/models/buckets-media500-error-model.ts` |

