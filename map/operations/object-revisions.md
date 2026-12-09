<!-- Generated file — do not edit; regenerated with the SDK. -->

# ObjectRevisions — operations

Accessor: `client.objectRevisions` · Source: `src/resources/object-revisions.ts` · 3 operations · Request and error types: namespace `ObjectRevisions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `cosmicjs-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createObjectRevision

- **Signature**: `createObjectRevision(request: ObjectRevisions.CreateObjectRevisionRequest, options?: RequestOptions): ApiPromise<RevisionResponse, ObjectRevisions.CreateObjectRevisionError>`
- **Wire**: `POST /buckets/{slug}/objects/{object_id}/revisions`
- **Auth**: `writeKey`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RevisionResponse`
- **Error**: `CosmicjsComError` with `kind: "api"`, an instance of `ObjectRevisions.CreateObjectRevisionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"bucketsObjectsRevisions400ErrorModel"` [400] `BucketsObjectsRevisions400ErrorModel` · `"bucketsObjectsRevisions401ErrorModel"` [401] `BucketsObjectsRevisions401ErrorModel` · `"bucketsObjectsRevisions402ErrorModel"` [402] `BucketsObjectsRevisions402ErrorModel` · `"bucketsObjectsRevisions404ErrorModel"` [404] `BucketsObjectsRevisions404ErrorModel` · `"bucketsObjectsRevisions429ErrorModel"` [429] `BucketsObjectsRevisions429ErrorModel` · `"bucketsObjectsRevisions500ErrorModel"` [500] `BucketsObjectsRevisions500ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ObjectRevisions.CreateObjectRevisionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `slug` | `path` | — | `string` | yes |
| `objectId` | `path` | `object_id` | `string` | yes |
| `body` | `body` | — | `BucketsObjectsRevisionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BucketsObjectsRevisionsRequest` | `bucketsObjectsRevisionsRequestSchema` | `src/models/buckets-objects-revisions-request.ts` |
| `RevisionResponse` | `revisionResponseSchema` | `src/models/revision-response.ts` |
| `BucketsObjectsRevisions400ErrorModel` | `bucketsObjectsRevisions400ErrorModelSchema` | `src/models/buckets-objects-revisions400-error-model.ts` |
| `BucketsObjectsRevisions401ErrorModel` | `bucketsObjectsRevisions401ErrorModelSchema` | `src/models/buckets-objects-revisions401-error-model.ts` |
| `BucketsObjectsRevisions402ErrorModel` | `bucketsObjectsRevisions402ErrorModelSchema` | `src/models/buckets-objects-revisions402-error-model.ts` |
| `BucketsObjectsRevisions404ErrorModel` | `bucketsObjectsRevisions404ErrorModelSchema` | `src/models/buckets-objects-revisions404-error-model.ts` |
| `BucketsObjectsRevisions429ErrorModel` | `bucketsObjectsRevisions429ErrorModelSchema` | `src/models/buckets-objects-revisions429-error-model.ts` |
| `BucketsObjectsRevisions500ErrorModel` | `bucketsObjectsRevisions500ErrorModelSchema` | `src/models/buckets-objects-revisions500-error-model.ts` |

### getObjectRevision

- **Signature**: `getObjectRevision(request: ObjectRevisions.GetObjectRevisionRequest, options?: RequestOptions): ApiPromise<RevisionResponse, ObjectRevisions.GetObjectRevisionError>`
- **Wire**: `GET /buckets/{slug}/objects/{object_id}/revisions/{revision_id}`
- **Auth**: `readKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RevisionResponse`
- **Error**: `CosmicjsComError` with `kind: "api"`, an instance of `ObjectRevisions.GetObjectRevisionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"bucketsObjectsRevisionsRevisionId400ErrorGetObjectRevision"` [400] `BucketsObjectsRevisionsRevisionId400ErrorGetObjectRevision` · `"bucketsObjectsRevisionsRevisionId401ErrorGetObjectRevision"` [401] `BucketsObjectsRevisionsRevisionId401ErrorGetObjectRevision` · `"bucketsObjectsRevisionsRevisionId402ErrorGetObjectRevision"` [402] `BucketsObjectsRevisionsRevisionId402ErrorGetObjectRevision` · `"bucketsObjectsRevisionsRevisionId404ErrorGetObjectRevision"` [404] `BucketsObjectsRevisionsRevisionId404ErrorGetObjectRevision` · `"bucketsObjectsRevisionsRevisionId429ErrorGetObjectRevision"` [429] `BucketsObjectsRevisionsRevisionId429ErrorGetObjectRevision` · `"bucketsObjectsRevisionsRevisionId500ErrorGetObjectRevision"` [500] `BucketsObjectsRevisionsRevisionId500ErrorGetObjectRevision` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ObjectRevisions.GetObjectRevisionRequest` (8):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `slug` | `path` | — | `string` | yes | — |
| `objectId` | `path` | `object_id` | `string` | yes | — |
| `revisionId` | `path` | `revision_id` | `string` | yes | — |
| `readKey` | `query` | `read_key` | `string` | no | — |
| `previewToken` | `query` | `preview_token` | `string` | no | — |
| `props` | `query` | — | `string` | no | — |
| `useCache` | `query` | — | `boolean` | no | `true` |
| `pretty` | `query` | — | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `RevisionResponse` | `revisionResponseSchema` | `src/models/revision-response.ts` |
| `BucketsObjectsRevisionsRevisionId400ErrorGetObjectRevision` | `bucketsObjectsRevisionsRevisionId400ErrorGetObjectRevisionSchema` | `src/models/buckets-objects-revisions-revision-id400-error-get-object-revision.ts` |
| `BucketsObjectsRevisionsRevisionId401ErrorGetObjectRevision` | `bucketsObjectsRevisionsRevisionId401ErrorGetObjectRevisionSchema` | `src/models/buckets-objects-revisions-revision-id401-error-get-object-revision.ts` |
| `BucketsObjectsRevisionsRevisionId402ErrorGetObjectRevision` | `bucketsObjectsRevisionsRevisionId402ErrorGetObjectRevisionSchema` | `src/models/buckets-objects-revisions-revision-id402-error-get-object-revision.ts` |
| `BucketsObjectsRevisionsRevisionId404ErrorGetObjectRevision` | `bucketsObjectsRevisionsRevisionId404ErrorGetObjectRevisionSchema` | `src/models/buckets-objects-revisions-revision-id404-error-get-object-revision.ts` |
| `BucketsObjectsRevisionsRevisionId429ErrorGetObjectRevision` | `bucketsObjectsRevisionsRevisionId429ErrorGetObjectRevisionSchema` | `src/models/buckets-objects-revisions-revision-id429-error-get-object-revision.ts` |
| `BucketsObjectsRevisionsRevisionId500ErrorGetObjectRevision` | `bucketsObjectsRevisionsRevisionId500ErrorGetObjectRevisionSchema` | `src/models/buckets-objects-revisions-revision-id500-error-get-object-revision.ts` |

### listObjectRevisions

- **Signature**: `listObjectRevisions(request: ObjectRevisions.ListObjectRevisionsRequest, options?: RequestOptions): ApiPromise<RevisionListResponse, ObjectRevisions.ListObjectRevisionsError>`
- **Wire**: `GET /buckets/{slug}/objects/{object_id}/revisions`
- **Auth**: `readKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RevisionListResponse`
- **Error**: `CosmicjsComError` with `kind: "api"`, an instance of `ObjectRevisions.ListObjectRevisionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"bucketsObjectsRevisions400ErrorModel"` [400] `BucketsObjectsRevisions400ErrorModel` · `"bucketsObjectsRevisions401ErrorModel"` [401] `BucketsObjectsRevisions401ErrorModel` · `"bucketsObjectsRevisions402ErrorModel"` [402] `BucketsObjectsRevisions402ErrorModel` · `"bucketsObjectsRevisions404ErrorModel"` [404] `BucketsObjectsRevisions404ErrorModel` · `"bucketsObjectsRevisions429ErrorModel"` [429] `BucketsObjectsRevisions429ErrorModel` · `"bucketsObjectsRevisions500ErrorModel"` [500] `BucketsObjectsRevisions500ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ObjectRevisions.ListObjectRevisionsRequest` (10):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `slug` | `path` | — | `string` | yes | — |
| `objectId` | `path` | `object_id` | `string` | yes | — |
| `readKey` | `query` | `read_key` | `string` | no | — |
| `previewToken` | `query` | `preview_token` | `string` | no | — |
| `props` | `query` | — | `string` | no | — |
| `sort` | `query` | — | `Sort1ListObjectRevisions` | no | — |
| `limit` | `query` | — | `number` | no | `1000` |
| `skip` | `query` | — | `number` | no | `0` |
| `useCache` | `query` | — | `boolean` | no | `true` |
| `pretty` | `query` | — | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Sort1ListObjectRevisions` | `sort1ListObjectRevisionsSchema` | `src/models/sort1-list-object-revisions.ts` |
| `RevisionListResponse` | `revisionListResponseSchema` | `src/models/revision-list-response.ts` |
| `BucketsObjectsRevisions400ErrorModel` | `bucketsObjectsRevisions400ErrorModelSchema` | `src/models/buckets-objects-revisions400-error-model.ts` |
| `BucketsObjectsRevisions401ErrorModel` | `bucketsObjectsRevisions401ErrorModelSchema` | `src/models/buckets-objects-revisions401-error-model.ts` |
| `BucketsObjectsRevisions402ErrorModel` | `bucketsObjectsRevisions402ErrorModelSchema` | `src/models/buckets-objects-revisions402-error-model.ts` |
| `BucketsObjectsRevisions404ErrorModel` | `bucketsObjectsRevisions404ErrorModelSchema` | `src/models/buckets-objects-revisions404-error-model.ts` |
| `BucketsObjectsRevisions429ErrorModel` | `bucketsObjectsRevisions429ErrorModelSchema` | `src/models/buckets-objects-revisions429-error-model.ts` |
| `BucketsObjectsRevisions500ErrorModel` | `bucketsObjectsRevisions500ErrorModelSchema` | `src/models/buckets-objects-revisions500-error-model.ts` |

