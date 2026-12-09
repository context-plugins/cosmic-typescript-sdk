<!-- Generated file — do not edit; regenerated with the SDK. -->

# Objects — operations

Accessor: `client.objects` · Source: `src/resources/objects.ts` · 6 operations · Request and error types: namespace `Objects`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `cosmicjs-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchObjects

- **Signature**: `batchObjects(request: Objects.BatchObjectsRequest, options?: RequestOptions): ApiPromise<BucketsObjectsBatchResponse, Objects.BatchObjectsError>`
- **Wire**: `POST /buckets/{slug}/objects/batch`
- **Auth**: `writeKey`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BucketsObjectsBatchResponse`
- **Error**: `CosmicjsComError` with `kind: "api"`, an instance of `Objects.BatchObjectsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"bucketsObjectsBatch400ErrorBatchObjects"` [400] `BucketsObjectsBatch400ErrorBatchObjects` · `"bucketsObjectsBatch401ErrorBatchObjects"` [401] `BucketsObjectsBatch401ErrorBatchObjects` · `"bucketsObjectsBatch402ErrorBatchObjects"` [402] `BucketsObjectsBatch402ErrorBatchObjects` · `"bucketsObjectsBatch404ErrorBatchObjects"` [404] `BucketsObjectsBatch404ErrorBatchObjects` · `"bucketsObjectsBatch429ErrorBatchObjects"` [429] `BucketsObjectsBatch429ErrorBatchObjects` · `"bucketsObjectsBatch500ErrorBatchObjects"` [500] `BucketsObjectsBatch500ErrorBatchObjects` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Objects.BatchObjectsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `slug` | `path` | `string` | yes |
| `body` | `body` | `BatchRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchRequest` | `batchRequestSchema` | `src/models/batch-request.ts` |
| `BucketsObjectsBatchResponse` | `bucketsObjectsBatchResponseSchema` | `src/models/buckets-objects-batch-response.ts` |
| `BucketsObjectsBatch400ErrorBatchObjects` | `bucketsObjectsBatch400ErrorBatchObjectsSchema` | `src/models/buckets-objects-batch400-error-batch-objects.ts` |
| `BucketsObjectsBatch401ErrorBatchObjects` | `bucketsObjectsBatch401ErrorBatchObjectsSchema` | `src/models/buckets-objects-batch401-error-batch-objects.ts` |
| `BucketsObjectsBatch402ErrorBatchObjects` | `bucketsObjectsBatch402ErrorBatchObjectsSchema` | `src/models/buckets-objects-batch402-error-batch-objects.ts` |
| `BucketsObjectsBatch404ErrorBatchObjects` | `bucketsObjectsBatch404ErrorBatchObjectsSchema` | `src/models/buckets-objects-batch404-error-batch-objects.ts` |
| `BucketsObjectsBatch429ErrorBatchObjects` | `bucketsObjectsBatch429ErrorBatchObjectsSchema` | `src/models/buckets-objects-batch429-error-batch-objects.ts` |
| `BucketsObjectsBatch500ErrorBatchObjects` | `bucketsObjectsBatch500ErrorBatchObjectsSchema` | `src/models/buckets-objects-batch500-error-batch-objects.ts` |

### createObject

- **Signature**: `createObject(request: Objects.CreateObjectRequest, options?: RequestOptions): ApiPromise<ObjectResponse, Objects.CreateObjectError>`
- **Wire**: `POST /buckets/{slug}/objects`
- **Auth**: `writeKey`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ObjectResponse`
- **Error**: `CosmicjsComError` with `kind: "api"`, an instance of `Objects.CreateObjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"bucketsObjects400ErrorModel"` [400] `BucketsObjects400ErrorModel` · `"bucketsObjects401ErrorModel"` [401] `BucketsObjects401ErrorModel` · `"bucketsObjects402ErrorModel"` [402] `BucketsObjects402ErrorModel` · `"bucketsObjects404ErrorModel"` [404] `BucketsObjects404ErrorModel` · `"bucketsObjects429ErrorModel"` [429] `BucketsObjects429ErrorModel` · `"bucketsObjects500ErrorModel"` [500] `BucketsObjects500ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Objects.CreateObjectRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `slug` | `path` | `string` | yes |
| `body` | `body` | `ObjectCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ObjectCreate` | `objectCreateSchema` | `src/models/object-create.ts` |
| `ObjectResponse` | `objectResponseSchema` | `src/models/object-response.ts` |
| `BucketsObjects400ErrorModel` | `bucketsObjects400ErrorModelSchema` | `src/models/buckets-objects400-error-model.ts` |
| `BucketsObjects401ErrorModel` | `bucketsObjects401ErrorModelSchema` | `src/models/buckets-objects401-error-model.ts` |
| `BucketsObjects402ErrorModel` | `bucketsObjects402ErrorModelSchema` | `src/models/buckets-objects402-error-model.ts` |
| `BucketsObjects404ErrorModel` | `bucketsObjects404ErrorModelSchema` | `src/models/buckets-objects404-error-model.ts` |
| `BucketsObjects429ErrorModel` | `bucketsObjects429ErrorModelSchema` | `src/models/buckets-objects429-error-model.ts` |
| `BucketsObjects500ErrorModel` | `bucketsObjects500ErrorModelSchema` | `src/models/buckets-objects500-error-model.ts` |

### deleteObject

- **Signature**: `deleteObject(request: Objects.DeleteObjectRequest, options?: RequestOptions): ApiPromise<BucketsObjectsResponse, Objects.DeleteObjectError>`
- **Wire**: `DELETE /buckets/{slug}/objects/{object_id}`
- **Auth**: `writeKey`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BucketsObjectsResponse`
- **Error**: `CosmicjsComError` with `kind: "api"`, an instance of `Objects.DeleteObjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"bucketsObjects401ErrorModel"` [401] `BucketsObjects401ErrorModel` · `"bucketsObjects402ErrorModel"` [402] `BucketsObjects402ErrorModel` · `"bucketsObjects404ErrorModel"` [404] `BucketsObjects404ErrorModel` · `"bucketsObjects429ErrorModel"` [429] `BucketsObjects429ErrorModel` · `"bucketsObjects500ErrorModel"` [500] `BucketsObjects500ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Objects.DeleteObjectRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `slug` | `path` | — | `string` | yes | — |
| `objectId` | `path` | `object_id` | `string` | yes | — |
| `triggerWebhook` | `query` | `trigger_webhook` | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `BucketsObjectsResponse` | `bucketsObjectsResponseSchema` | `src/models/buckets-objects-response.ts` |
| `BucketsObjects401ErrorModel` | `bucketsObjects401ErrorModelSchema` | `src/models/buckets-objects401-error-model.ts` |
| `BucketsObjects402ErrorModel` | `bucketsObjects402ErrorModelSchema` | `src/models/buckets-objects402-error-model.ts` |
| `BucketsObjects404ErrorModel` | `bucketsObjects404ErrorModelSchema` | `src/models/buckets-objects404-error-model.ts` |
| `BucketsObjects429ErrorModel` | `bucketsObjects429ErrorModelSchema` | `src/models/buckets-objects429-error-model.ts` |
| `BucketsObjects500ErrorModel` | `bucketsObjects500ErrorModelSchema` | `src/models/buckets-objects500-error-model.ts` |

### getObject

- **Signature**: `getObject(request: Objects.GetObjectRequest, options?: RequestOptions): ApiPromise<ObjectResponse, Objects.GetObjectError>`
- **Wire**: `GET /buckets/{slug}/objects/{object_id}`
- **Auth**: `readKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ObjectResponse`
- **Error**: `CosmicjsComError` with `kind: "api"`, an instance of `Objects.GetObjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"bucketsObjects400ErrorModel"` [400] `BucketsObjects400ErrorModel` · `"bucketsObjects401ErrorModel"` [401] `BucketsObjects401ErrorModel` · `"bucketsObjects402ErrorModel"` [402] `BucketsObjects402ErrorModel` · `"bucketsObjects404ErrorModel"` [404] `BucketsObjects404ErrorModel` · `"bucketsObjects429ErrorModel"` [429] `BucketsObjects429ErrorModel` · `"bucketsObjects500ErrorModel"` [500] `BucketsObjects500ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Objects.GetObjectRequest` (9):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `slug` | `path` | — | `string` | yes | — |
| `objectId` | `path` | `object_id` | `string` | yes | — |
| `readKey` | `query` | `read_key` | `string` | no | — |
| `previewToken` | `query` | `preview_token` | `string` | no | — |
| `props` | `query` | — | `string` | no | — |
| `status` | `query` | — | `Status4VariantPumbdl` | no | — |
| `depth` | `query` | — | `number` | no | `0` |
| `useCache` | `query` | — | `boolean` | no | `true` |
| `pretty` | `query` | — | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Status4VariantPumbdl` | `status4VariantPumbdlSchema` | `src/models/status4-variant-pumbdl.ts` |
| `ObjectResponse` | `objectResponseSchema` | `src/models/object-response.ts` |
| `BucketsObjects400ErrorModel` | `bucketsObjects400ErrorModelSchema` | `src/models/buckets-objects400-error-model.ts` |
| `BucketsObjects401ErrorModel` | `bucketsObjects401ErrorModelSchema` | `src/models/buckets-objects401-error-model.ts` |
| `BucketsObjects402ErrorModel` | `bucketsObjects402ErrorModelSchema` | `src/models/buckets-objects402-error-model.ts` |
| `BucketsObjects404ErrorModel` | `bucketsObjects404ErrorModelSchema` | `src/models/buckets-objects404-error-model.ts` |
| `BucketsObjects429ErrorModel` | `bucketsObjects429ErrorModelSchema` | `src/models/buckets-objects429-error-model.ts` |
| `BucketsObjects500ErrorModel` | `bucketsObjects500ErrorModelSchema` | `src/models/buckets-objects500-error-model.ts` |

### listObjects

- **Signature**: `listObjects(request: Objects.ListObjectsRequest, options?: RequestOptions): ApiPromise<ObjectListResponse, Objects.ListObjectsError>`
- **Wire**: `GET /buckets/{slug}/objects`
- **Auth**: `readKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ObjectListResponse`
- **Error**: `CosmicjsComError` with `kind: "api"`, an instance of `Objects.ListObjectsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"bucketsObjects400ErrorModel"` [400] `BucketsObjects400ErrorModel` · `"bucketsObjects401ErrorModel"` [401] `BucketsObjects401ErrorModel` · `"bucketsObjects402ErrorModel"` [402] `BucketsObjects402ErrorModel` · `"bucketsObjects404ErrorModel"` [404] `BucketsObjects404ErrorModel` · `"bucketsObjects413ErrorListObjects"` [413] `BucketsObjects413ErrorListObjects` · `"bucketsObjects429ErrorModel"` [429] `BucketsObjects429ErrorModel` · `"bucketsObjects500ErrorModel"` [500] `BucketsObjects500ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Objects.ListObjectsRequest` (13):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `slug` | `path` | — | `string` | yes | — |
| `readKey` | `query` | `read_key` | `string` | no | — |
| `previewToken` | `query` | `preview_token` | `string` | no | — |
| `query` | `query` | — | `string` | no | — |
| `props` | `query` | — | `string` | no | — |
| `status` | `query` | — | `Status4VariantPumbdl` | no | — |
| `sort` | `query` | — | `string` | no | `"-order"` |
| `limit` | `query` | — | `number` | no | `1000` |
| `skip` | `query` | — | `number` | no | `0` |
| `depth` | `query` | — | `number` | no | `0` |
| `after` | `query` | — | `string` | no | — |
| `useCache` | `query` | — | `boolean` | no | `true` |
| `pretty` | `query` | — | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Status4VariantPumbdl` | `status4VariantPumbdlSchema` | `src/models/status4-variant-pumbdl.ts` |
| `ObjectListResponse` | `objectListResponseSchema` | `src/models/object-list-response.ts` |
| `BucketsObjects400ErrorModel` | `bucketsObjects400ErrorModelSchema` | `src/models/buckets-objects400-error-model.ts` |
| `BucketsObjects401ErrorModel` | `bucketsObjects401ErrorModelSchema` | `src/models/buckets-objects401-error-model.ts` |
| `BucketsObjects402ErrorModel` | `bucketsObjects402ErrorModelSchema` | `src/models/buckets-objects402-error-model.ts` |
| `BucketsObjects404ErrorModel` | `bucketsObjects404ErrorModelSchema` | `src/models/buckets-objects404-error-model.ts` |
| `BucketsObjects413ErrorListObjects` | `bucketsObjects413ErrorListObjectsSchema` | `src/models/buckets-objects413-error-list-objects.ts` |
| `BucketsObjects429ErrorModel` | `bucketsObjects429ErrorModelSchema` | `src/models/buckets-objects429-error-model.ts` |
| `BucketsObjects500ErrorModel` | `bucketsObjects500ErrorModelSchema` | `src/models/buckets-objects500-error-model.ts` |

### updateObject

- **Signature**: `updateObject(request: Objects.UpdateObjectRequest, options?: RequestOptions): ApiPromise<ObjectResponse, Objects.UpdateObjectError>`
- **Wire**: `PATCH /buckets/{slug}/objects/{object_id}`
- **Auth**: `writeKey`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ObjectResponse`
- **Error**: `CosmicjsComError` with `kind: "api"`, an instance of `Objects.UpdateObjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"bucketsObjects400ErrorModel"` [400] `BucketsObjects400ErrorModel` · `"bucketsObjects401ErrorModel"` [401] `BucketsObjects401ErrorModel` · `"bucketsObjects402ErrorModel"` [402] `BucketsObjects402ErrorModel` · `"bucketsObjects404ErrorModel"` [404] `BucketsObjects404ErrorModel` · `"bucketsObjects429ErrorModel"` [429] `BucketsObjects429ErrorModel` · `"bucketsObjects500ErrorModel"` [500] `BucketsObjects500ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Objects.UpdateObjectRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `slug` | `path` | — | `string` | yes |
| `objectId` | `path` | `object_id` | `string` | yes |
| `body` | `body` | — | `BucketsObjectsRequestUpdateObject` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BucketsObjectsRequestUpdateObject` | `bucketsObjectsRequestUpdateObjectSchema` | `src/models/buckets-objects-request-update-object.ts` |
| `ObjectResponse` | `objectResponseSchema` | `src/models/object-response.ts` |
| `BucketsObjects400ErrorModel` | `bucketsObjects400ErrorModelSchema` | `src/models/buckets-objects400-error-model.ts` |
| `BucketsObjects401ErrorModel` | `bucketsObjects401ErrorModelSchema` | `src/models/buckets-objects401-error-model.ts` |
| `BucketsObjects402ErrorModel` | `bucketsObjects402ErrorModelSchema` | `src/models/buckets-objects402-error-model.ts` |
| `BucketsObjects404ErrorModel` | `bucketsObjects404ErrorModelSchema` | `src/models/buckets-objects404-error-model.ts` |
| `BucketsObjects429ErrorModel` | `bucketsObjects429ErrorModelSchema` | `src/models/buckets-objects429-error-model.ts` |
| `BucketsObjects500ErrorModel` | `bucketsObjects500ErrorModelSchema` | `src/models/buckets-objects500-error-model.ts` |

