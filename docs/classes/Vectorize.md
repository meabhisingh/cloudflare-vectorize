[**cloudflare-vectorize**](../README.md)

***

[cloudflare-vectorize](../globals.md) / Vectorize

# Class: Vectorize

Defined in: [main.ts:41](https://github.com/meabhisingh/cloudflare-vectorize/blob/5b7fa4bdb75488a7a6ac752d6ff9ba3a229842c8/src/main.ts#L41)

## Constructors

### Constructor

> **new Vectorize**(`options`): `Vectorize`

Defined in: [main.ts:45](https://github.com/meabhisingh/cloudflare-vectorize/blob/5b7fa4bdb75488a7a6ac752d6ff9ba3a229842c8/src/main.ts#L45)

#### Parameters

##### options

`VectorizeParams`

#### Returns

`Vectorize`

## Methods

### createVectorizeIndex()

> **createVectorizeIndex**(`params`): `Promise`\<`CreateVectorizeIndexResponse`\>

Defined in: [main.ts:103](https://github.com/meabhisingh/cloudflare-vectorize/blob/5b7fa4bdb75488a7a6ac752d6ff9ba3a229842c8/src/main.ts#L103)

Creates a new vectorize index with the specified parameters.

#### Parameters

##### params

`CreateVectorizeIndexParams`

The parameters for creating the vectorize index, including:
  - `name`: The name of the index.
  - `description`: A description of the index.
  - `config`: Configuration options for the index.

#### Returns

`Promise`\<`CreateVectorizeIndexResponse`\>

A promise that resolves to the response of the create vectorize index operation.

***

### deleteVectorizeIndex()

> **deleteVectorizeIndex**(`params`): `Promise`\<`DeleteVectorizeIndexResponse`\>

Defined in: [main.ts:132](https://github.com/meabhisingh/cloudflare-vectorize/blob/5b7fa4bdb75488a7a6ac752d6ff9ba3a229842c8/src/main.ts#L132)

Deletes a vectorize index by its name.

#### Parameters

##### params

`DeleteVectorizeIndexParams`

The parameters containing the index name to delete.

#### Returns

`Promise`\<`DeleteVectorizeIndexResponse`\>

A promise that resolves with the response of the delete operation.

***

### deleteVectorsByIdentifier()

> **deleteVectorsByIdentifier**(`params`): `Promise`\<`DeleteVectorsByIdentifierResponse`\>

Defined in: [main.ts:155](https://github.com/meabhisingh/cloudflare-vectorize/blob/5b7fa4bdb75488a7a6ac752d6ff9ba3a229842c8/src/main.ts#L155)

Deletes vectors from the specified index by their identifiers.

#### Parameters

##### params

`DeleteVectorsByIdentifierParams`

The parameters for deleting vectors by identifier.

#### Returns

`Promise`\<`DeleteVectorsByIdentifierResponse`\>

A promise that resolves to the response of the delete operation.

***

### getVectorizeIndex()

> **getVectorizeIndex**(`params`): `Promise`\<`GetVectorizeIndexResponse`\>

Defined in: [main.ts:181](https://github.com/meabhisingh/cloudflare-vectorize/blob/5b7fa4bdb75488a7a6ac752d6ff9ba3a229842c8/src/main.ts#L181)

Retrieves information about a specific vectorize index.

#### Parameters

##### params

`GetVectorizeIndexParams`

The parameters required to get the vectorize index, including the index name.

#### Returns

`Promise`\<`GetVectorizeIndexResponse`\>

A promise that resolves to the response containing details of the vectorize index.

***

### getVectorizeIndexInfo()

> **getVectorizeIndexInfo**(`params`): `Promise`\<`GetVectorizeIndexInfoResponse`\>

Defined in: [main.ts:229](https://github.com/meabhisingh/cloudflare-vectorize/blob/5b7fa4bdb75488a7a6ac752d6ff9ba3a229842c8/src/main.ts#L229)

Retrieves detailed information about a vectorize index.

#### Parameters

##### params

`GetVectorizeIndexInfoParams`

The parameters containing the index name.

#### Returns

`Promise`\<`GetVectorizeIndexInfoResponse`\>

The response from the API.

***

### getVectorsByIdentifier()

> **getVectorsByIdentifier**(`params`): `Promise`\<`GetVectorsByIdentifierResponse`\>

Defined in: [main.ts:204](https://github.com/meabhisingh/cloudflare-vectorize/blob/5b7fa4bdb75488a7a6ac752d6ff9ba3a229842c8/src/main.ts#L204)

Retrieves vectors from the specified index by their unique identifiers.

#### Parameters

##### params

`GetVectorsByIdentifierParams`

The parameters for fetching vectors by identifier.

#### Returns

`Promise`\<`GetVectorsByIdentifierResponse`\>

A promise that resolves to the response containing the requested vectors.

***

### insertVectorsIndex()

> **insertVectorsIndex**(`params`): `Promise`\<`InsertVectorizeIndexResponse`\>

Defined in: [main.ts:253](https://github.com/meabhisingh/cloudflare-vectorize/blob/5b7fa4bdb75488a7a6ac752d6ff9ba3a229842c8/src/main.ts#L253)

Inserts vectors into a specified index in the Cloudflare Vectorize service.

#### Parameters

##### params

`InsertVectorizeIndexParams`

The parameters for inserting vectors.

#### Returns

`Promise`\<`InsertVectorizeIndexResponse`\>

A promise that resolves to the response of the insert operation.

***

### listVectorizeIndex()

> **listVectorizeIndex**(): `Promise`\<`ListVectorizeIndexResponse`\>

Defined in: [main.ts:284](https://github.com/meabhisingh/cloudflare-vectorize/blob/5b7fa4bdb75488a7a6ac752d6ff9ba3a229842c8/src/main.ts#L284)

Retrieves a list of vectorize indexes from the Cloudflare Vectorize API.

#### Returns

`Promise`\<`ListVectorizeIndexResponse`\>

A promise that resolves to a ListVectorizeIndexResponse containing the vectorize index data.

#### Example

```ts
const indexes = await listVectorizeIndex();
```

***

### queryVectors()

> **queryVectors**(`params`): `Promise`\<`QueryVectorsResponse`\>

Defined in: [main.ts:309](https://github.com/meabhisingh/cloudflare-vectorize/blob/5b7fa4bdb75488a7a6ac752d6ff9ba3a229842c8/src/main.ts#L309)

Queries a vector index with the provided vector and optional filters.

#### Parameters

##### params

`QueryVectorsParams`

The parameters for querying vectors.

#### Returns

`Promise`\<`QueryVectorsResponse`\>

A promise that resolves to the query response containing matched vectors and metadata.

***

### toNDJSON()

> **toNDJSON**(`items`): `string`

Defined in: [main.ts:380](https://github.com/meabhisingh/cloudflare-vectorize/blob/5b7fa4bdb75488a7a6ac752d6ff9ba3a229842c8/src/main.ts#L380)

Converts an array of objects into an NDJSON (Newline Delimited JSON) string.

Each object in the input array is serialized to a JSON string and separated by a newline character.

#### Parameters

##### items

`object`[]

An array of objects to be converted to NDJSON format.

#### Returns

`string`

A string representing the NDJSON serialization of the input objects.

***

### upsertVectors()

> **upsertVectors**(`params`): `Promise`\<`UpsertVectorsResponse`\>

Defined in: [main.ts:349](https://github.com/meabhisingh/cloudflare-vectorize/blob/5b7fa4bdb75488a7a6ac752d6ff9ba3a229842c8/src/main.ts#L349)

Upserts vectors into the specified index.

Sends a POST request to the `{indexName}/upsert` endpoint with NDJSON data.
Optionally handles unparsable vectors according to the provided behavior.

#### Parameters

##### params

`UpsertVectorsParams`

The parameters for upserting vectors.

#### Returns

`Promise`\<`UpsertVectorsResponse`\>

A promise that resolves to the upsert vectors response.
