export interface DocumentMetadata {
  id: string;
  title: string;
  filename: string;
  fileSize?: string;
  uploadedAt?: string;
}

export interface SummaryResponseMeta {
  url: string;
  status: number;
  statusText: string;
  contentType: string;
  responseTimeMs: number;
}

export interface SummaryState {
  data: string | null;
  meta: SummaryResponseMeta | null;
  isLoading: boolean;
  error: string | null;
  fetchedAt: number | null;
}

export interface PdfViewerProps {
  documentId: string;
  onLoadSuccess?: (numPages: number) => void;
  onError?: (error: Error) => void;
}

export interface SummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  documentId: string;
  summaryState: SummaryState;
  onRefreshSummary: () => void;
}
