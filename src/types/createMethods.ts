import { Metric, CloudflareError, VectorIndexResult } from "./common";

type CreateVectorizeIndexParams = {
  name: string;
  description?: string;
  config: {
    dimensions: number;
    metric: Metric;
  };
};

interface CreateVectorizeIndexResponse {
  errors: CloudflareError[];
  messages: CloudflareError[];
  result: VectorIndexResult;
  success: boolean;
}

type InsertVectorizeIndexParams = {
  indexName: string;
  ndjson: string;
  unparsableBehavior?: "error" | "discard";
};

interface InsertVectorizeIndexResponse {
  errors: CloudflareError[];
  messages: CloudflareError[];
  result: {
    mutationId: string;
  };
  success: boolean;
}

type UpsertVectorsParams = {
  indexName: string;
  ndjson: string;
  unparsableBehavior?: "error" | "discard";
};

interface UpsertVectorsResponse {
  errors: CloudflareError[];
  messages: CloudflareError[];
  result: {
    mutationId: string;
  };
  success: boolean;
}

export type {
  CreateVectorizeIndexParams,
  CreateVectorizeIndexResponse,
  InsertVectorizeIndexParams,
  InsertVectorizeIndexResponse,
  UpsertVectorsParams,
  UpsertVectorsResponse,
};
