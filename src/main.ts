import { CloudflareError } from "./types/common";
import {
  CreateVectorizeIndexParams,
  CreateVectorizeIndexResponse,
  InsertVectorizeIndexParams,
  InsertVectorizeIndexResponse,
  UpsertVectorsParams,
  UpsertVectorsResponse,
} from "./types/createMethods";
import {
  DeleteVectorizeIndexParams,
  DeleteVectorizeIndexResponse,
  DeleteVectorsByIdentifierParams,
  DeleteVectorsByIdentifierResponse,
} from "./types/deleteMethods";
import {
  GetVectorizeIndexInfoParams,
  GetVectorizeIndexInfoResponse,
  GetVectorizeIndexParams,
  GetVectorizeIndexResponse,
  GetVectorsByIdentifierParams,
  GetVectorsByIdentifierResponse,
  ListVectorizeIndexResponse,
  QueryVectorsParams,
  QueryVectorsResponse,
} from "./types/getMethods";

type VectorizeParams = {
  credentials:
    | {
        email: string;
        apiKey: string;
        accountId: string;
      }
    | {
        accountId: string;
        token: string;
      };
};

/**
 * Provides a TypeScript client for interacting with the Cloudflare Vectorize API.
 *
 * The `Vectorize` class enables management and querying of vector indexes, including
 * creating, deleting, listing, and updating indexes, as well as inserting, upserting,
 * deleting, and querying vectors within those indexes.
 *
 * Authentication is handled via Cloudflare API credentials (API key or token).
 *
 * @example
 * ```typescript
 * const vectorize = new Vectorize({
 *   credentials: {
 *     accountId: "your-account-id",
 *     email: "your-email@example.com",
 *     apiKey: "your-api-key"
 *   }
 * });
 *
 * // Create a new index
 * await vectorize.createVectorizeIndex({ name: "my-index", description: "Test index", config: { ... } });
 *
 * // Insert vectors
 * const ndjson = vectorize.toNDJSON([{ id: "vec1", values: [0.1, 0.2, 0.3] }]);
 * await vectorize.insertVectorsIndex({ indexName: "my-index", ndjson });
 *
 * // Query vectors
 * const result = await vectorize.queryVectors({
 *   indexName: "my-index",
 *   vector: [0.1, 0.2, 0.3],
 *   topK: 5
 * });
 * ```
 *
 * @remarks
 * - All methods return Promises that resolve to the API response types.
 * - NDJSON utilities are provided for bulk vector operations.
 * - Error handling includes parsing Cloudflare error messages.
 */
class Vectorize {
  private baseUrl: string = "";
  private authHeaders = {};

  constructor(private options: VectorizeParams) {
    this.baseUrl = `https://api.cloudflare.com/client/v4/accounts/${this.options.credentials.accountId}/vectorize/v2/indexes/`;

    this.authHeaders =
      "email" in this.options.credentials
        ? {
            "X-Auth-Email": this.options.credentials.email,
            "X-Auth-Key": this.options.credentials.apiKey,
          }
        : {
            Authorization: this.options.credentials.token,
          };
  }

  private async request<T>(
    path: string,
    init?: RequestInit,
    action?: string
  ): Promise<T> {
    const url = new URL(path, this.baseUrl).toString();
    try {
      const res = await fetch(url, init);
      let data: any;
      const contentType = res.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        data = await res.json();
      } else {
        data = await res.text();
      }

      if (!res.ok || !data.success) {
        const errMsg =
          data.errors?.map((e: CloudflareError) => e.message).join(", ") ||
          data.messages?.map((m: CloudflareError) => m.message).join(", ") ||
          (typeof data === "string" ? data : JSON.stringify(data)) ||
          "Unknown error";

        throw new Error(
          `Failed to ${action} (status ${res.status}): ${errMsg}`
        );
      }

      return data;
    } catch (error) {
      if (error instanceof Error) throw new Error(error.message);
      else throw new Error("Something went wrong");
    }
  }

  /**
   * Creates a new vectorize index with the specified parameters.
   *
   * @param params - The parameters for creating the vectorize index, including:
   *   - `name`: The name of the index.
   *   - `description`: A description of the index.
   *   - `config`: Configuration options for the index.
   * @returns A promise that resolves to the response of the create vectorize index operation.
   */
  createVectorizeIndex = async ({
    name,
    description,
    config,
  }: CreateVectorizeIndexParams): Promise<CreateVectorizeIndexResponse> => {
    return this.request<CreateVectorizeIndexResponse>(
      "",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...this.authHeaders,
        },
        body: JSON.stringify({
          name,
          description,
          config,
        }),
      },
      "create vectorize index"
    );
  };

  /**
   * Deletes a vectorize index by its name.
   *
   * @param {DeleteVectorizeIndexParams} params - The parameters containing the index name to delete.
   * @returns {Promise<DeleteVectorizeIndexResponse>} A promise that resolves with the response of the delete operation.
   */
  deleteVectorizeIndex = async ({
    indexName,
  }: DeleteVectorizeIndexParams): Promise<DeleteVectorizeIndexResponse> => {
    return this.request<DeleteVectorizeIndexResponse>(
      indexName,
      {
        method: "DELETE",
        headers: {
          ...this.authHeaders,
        },
      },
      "delete vectorize index"
    );
  };

  /**
   * Deletes vectors from the specified index by their identifiers.
   *
   * @param params - The parameters for deleting vectors by identifier.
   * @param params.indexName - The name of the index from which to delete vectors.
   * @param params.ids - An array of vector identifiers to delete.
   * @returns A promise that resolves to the response of the delete operation.
   */
  deleteVectorsByIdentifier = async ({
    indexName,
    ids,
  }: DeleteVectorsByIdentifierParams): Promise<DeleteVectorsByIdentifierResponse> => {
    return this.request<DeleteVectorsByIdentifierResponse>(
      `${indexName}/delete_by_ids`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...this.authHeaders,
        },
        body: JSON.stringify({
          ids,
        }),
      },
      "delete vector by identifier"
    );
  };

  /**
   * Retrieves information about a specific vectorize index.
   *
   * @param params - The parameters required to get the vectorize index, including the index name.
   * @returns A promise that resolves to the response containing details of the vectorize index.
   */
  getVectorizeIndex = async ({
    indexName,
  }: GetVectorizeIndexParams): Promise<GetVectorizeIndexResponse> => {
    return this.request<GetVectorizeIndexResponse>(
      indexName,
      {
        method: "GET",
        headers: {
          ...this.authHeaders,
        },
      },
      "get vectorize index"
    );
  };

  /**
   * Retrieves vectors from the specified index by their unique identifiers.
   *
   * @param params - The parameters for fetching vectors by identifier.
   * @param params.indexName - The name of the index to query.
   * @param params.ids - An array of unique identifiers for the vectors to retrieve.
   * @returns A promise that resolves to the response containing the requested vectors.
   */
  getVectorsByIdentifier = async ({
    indexName,
    ids,
  }: GetVectorsByIdentifierParams): Promise<GetVectorsByIdentifierResponse> => {
    return this.request<GetVectorsByIdentifierResponse>(
      `${indexName}/get_by_ids`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...this.authHeaders,
        },
        body: JSON.stringify({
          ids,
        }),
      },
      "get vectors by identifier"
    );
  };

  /**
   * Retrieves detailed information about a vectorize index.
   * @param {GetVectorizeIndexInfoParams} params - The parameters containing the index name.
   * @returns {Promise<GetVectorizeIndexInfoResponse>} The response from the API.
   */
  getVectorizeIndexInfo = async ({
    indexName,
  }: GetVectorizeIndexInfoParams): Promise<GetVectorizeIndexInfoResponse> => {
    return this.request<GetVectorizeIndexInfoResponse>(
      `${indexName}/info`,
      {
        method: "GET",
        headers: {
          ...this.authHeaders,
        },
      },
      "get vectorize index Info"
    );
  };

  /**
   * Inserts vectors into a specified index in the Cloudflare Vectorize service.
   *
   * @param params - The parameters for inserting vectors.
   * @param params.indexName - The name of the index to insert vectors into.
   * @param params.ndjson - The NDJSON string containing the vectors to insert.
   * @param params.unparsableBehavior - Optional behavior for handling unparsable vectors.
   * @returns A promise that resolves to the response of the insert operation.
   */
  insertVectorsIndex = async ({
    indexName,
    ndjson,
    unparsableBehavior,
  }: InsertVectorizeIndexParams): Promise<InsertVectorizeIndexResponse> => {
    const query = unparsableBehavior
      ? `?unparsable-behavior=${unparsableBehavior}`
      : "";

    return this.request<InsertVectorizeIndexResponse>(
      `${indexName}/insert${query}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-ndjson",
          ...this.authHeaders,
        },
        body: ndjson,
      },
      "insert vectors index"
    );
  };

  /**
   * Retrieves a list of vectorize indexes from the Cloudflare Vectorize API.
   *
   * @returns A promise that resolves to a {@link ListVectorizeIndexResponse} containing the vectorize index data.
   *
   * @example
   * const indexes = await listVectorizeIndex();
   */
  listVectorizeIndex = async (): Promise<ListVectorizeIndexResponse> => {
    return this.request<ListVectorizeIndexResponse>(
      "",
      {
        method: "GET",
        headers: {
          ...this.authHeaders,
        },
      },
      "list vectorize index"
    );
  };

  /**
   * Queries a vector index with the provided vector and optional filters.
   *
   * @param params - The parameters for querying vectors.
   * @param params.indexName - The name of the vector index to query.
   * @param params.vector - The query vector to search with.
   * @param params.filter - Optional filter to apply to the query.
   * @param params.returnMetadata - Specifies the metadata to return ("none" by default).
   * @param params.returnValues - Optional flag to indicate if vector values should be returned.
   * @param params.topK - The number of top results to return.
   * @returns A promise that resolves to the query response containing matched vectors and metadata.
   */
  queryVectors = async ({
    indexName,
    vector,
    filter,
    returnMetadata = "none",
    returnValues,
    topK,
  }: QueryVectorsParams): Promise<QueryVectorsResponse> => {
    return this.request<QueryVectorsResponse>(
      `${indexName}/query`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...this.authHeaders,
        },
        body: JSON.stringify({
          vector,
          filter,
          topK,
          returnMetadata,
          returnValues,
        }),
      },
      "query vectors"
    );
  };

  /**
   * Upserts vectors into the specified index.
   *
   * Sends a POST request to the `{indexName}/upsert` endpoint with NDJSON data.
   * Optionally handles unparsable vectors according to the provided behavior.
   *
   * @param params - The parameters for upserting vectors.
   * @param params.indexName - The name of the index to upsert vectors into.
   * @param params.ndjson - The NDJSON string containing vector data.
   * @param params.unparsableBehavior - Optional behavior for handling unparsable vectors.
   * @returns A promise that resolves to the upsert vectors response.
   */
  upsertVectors = async ({
    indexName,
    ndjson,
    unparsableBehavior,
  }: UpsertVectorsParams): Promise<UpsertVectorsResponse> => {
    const query = unparsableBehavior
      ? `?unparsable-behavior=${unparsableBehavior}`
      : "";

    return this.request<UpsertVectorsResponse>(
      `${indexName}/upsert${query}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-ndjson",
          ...this.authHeaders,
        },
        body: ndjson,
      },
      "upsert vectors"
    );
  };

  /**
   * Converts an array of objects into an NDJSON (Newline Delimited JSON) string.
   *
   * Each object in the input array is serialized to a JSON string and separated by a newline character.
   *
   * @param items - An array of objects to be converted to NDJSON format.
   * @returns A string representing the NDJSON serialization of the input objects.
   */
  toNDJSON(items: object[]): string {
    return items.map((i) => JSON.stringify(i)).join("\n");
  }
}

export { Vectorize };
