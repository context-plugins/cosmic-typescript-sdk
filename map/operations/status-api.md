<!-- Generated file — do not edit; regenerated with the SDK. -->

# StatusApi — operations

Accessor: `client.statusApi` · Source: `src/resources/status-api.ts` · 2 operations · Request and error types: namespace `StatusApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `cosmicjs-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getOpenApiSpec

- **Signature**: `getOpenApiSpec(options?: RequestOptions): ApiPromise<OpenapiJsonResponseGetOpenApiSpec, StatusApi.GetOpenApiSpecError>`
- **Wire**: `GET /openapi.json`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `OpenapiJsonResponseGetOpenApiSpec`
- **Error**: `CosmicjsComError` with `kind: "api"`, an instance of `StatusApi.GetOpenApiSpecError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"openapiJson500ErrorGetOpenApiSpec"` [500] `OpenapiJson500ErrorGetOpenApiSpec` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `OpenapiJsonResponseGetOpenApiSpec` | `openapiJsonResponseGetOpenApiSpecSchema` | `src/models/openapi-json-response-get-open-api-spec.ts` |
| `OpenapiJson500ErrorGetOpenApiSpec` | `openapiJson500ErrorGetOpenApiSpecSchema` | `src/models/openapi-json500-error-get-open-api-spec.ts` |

### getStatus

- **Signature**: `getStatus(options?: RequestOptions): ApiPromise<StatusResponse, StatusApi.GetStatusError>`
- **Wire**: `GET /status`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `StatusResponse`
- **Error**: `CosmicjsComError` with `kind: "api"`, an instance of `StatusApi.GetStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"status500ErrorGetStatus"` [500] `Status500ErrorGetStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusResponse` | `statusResponseSchema` | `src/models/status-response.ts` |
| `Status500ErrorGetStatus` | `status500ErrorGetStatusSchema` | `src/models/status500-error-get-status.ts` |

