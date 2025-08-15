type Metric = "cosine" | "euclidean" | "dot-product";

interface CloudflareError {
  code: number;
  message: string;
  documentation_url: string;
  source?: {
    pointer?: string;
  };
}

interface VectorIndexConfig {
  dimensions: number;
  metric: Metric;
}

interface VectorIndexResult {
  config: VectorIndexConfig;
  description?: string;
  name: string;
}

export type { Metric, CloudflareError, VectorIndexConfig, VectorIndexResult };
