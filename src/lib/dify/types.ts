export type DifyChatRequest = {
  inputs: Record<string, unknown>;
  query: string;
  response_mode: "blocking" | "streaming";
  conversation_id?: string;
  user: string;
};

export type DifyRetrieverResource = {
  position?: number;
  dataset_id?: string;
  dataset_name?: string;
  document_id?: string;
  document_name?: string;
  segment_id?: string;
  score?: number;
  content?: string;
};

export type DifyChatResponse = {
  answer: string;
  conversation_id: string;
  message_id: string;
  metadata?: {
    retriever_resources?: DifyRetrieverResource[];
  };
};

export type DifySuggestedResponse = {
  result: "success";
  data: string[];
};

