import { CloudflareError, VectorIndexResult } from "./common";

type GetVectorizeIndexParams = {
  indexName: string;
};

interface GetVectorizeIndexResponse {
  errors: CloudflareError[];
  messages: CloudflareError[];
  result: VectorIndexResult;
  success: boolean;
}

type GetVectorsByIdentifierParams = GetVectorizeIndexParams & {
  ids: string[];
};

interface GetVectorsByIdentifierResponse {
  errors: CloudflareError[];
  messages: CloudflareError[];
  result: unknown[];
  success: boolean;
}

type GetVectorizeIndexInfoParams = {
  indexName: string;
};

interface GetVectorizeIndexInfoResponse {
  errors: CloudflareError[];
  messages: CloudflareError[];
  result: {
    dimensions?: number;
    processedUpToDatetime?: string;
    processedUpToMutation?: string;
    vectorCount?: number;
  };
  success: boolean;
}

interface ListVectorizeIndexResponse {
  errors: CloudflareError[];
  messages: CloudflareError[];
  result: VectorIndexResult;
  success: boolean;
}

type QueryVectorsParams = {
  indexName: string;
  vector: number[];
  filter?: unknown;
  returnMetadata?: "none" | "indexed" | "all";
  returnValues?: boolean;
  topK?: number;
};

interface QueryVectorsResponse {
  errors: CloudflareError[];
  messages: CloudflareError[];
  result: {
    count?: number;
    matches?: {
      id?: string;
      metadata?: unknown;
      namespace?: string;
      score?: number;
      values?: number[];
    }[];
  };
  success: boolean;
}

export type {
  GetVectorizeIndexParams,
  GetVectorizeIndexResponse,
  GetVectorsByIdentifierParams,
  GetVectorsByIdentifierResponse,
  GetVectorizeIndexInfoParams,
  GetVectorizeIndexInfoResponse,
  ListVectorizeIndexResponse,
  QueryVectorsParams,
  QueryVectorsResponse,
};
