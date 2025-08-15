import { CloudflareError } from "./common";

type DeleteVectorizeIndexParams = {
  indexName: string;
};

interface DeleteVectorizeIndexResponse {
  errors: CloudflareError[];
  messages: CloudflareError[];
  result: {};
  success: boolean;
}

type DeleteVectorsByIdentifierParams = DeleteVectorizeIndexParams & {
  ids: string[];
};

interface DeleteVectorsByIdentifierResponse {
  errors: CloudflareError[];
  messages: CloudflareError[];
  result: { mutationId: string };
  success: boolean;
}

export type {
  DeleteVectorizeIndexParams,
  DeleteVectorsByIdentifierParams,
  DeleteVectorizeIndexResponse,
  DeleteVectorsByIdentifierResponse,
};
