import React, { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Loader2, 
  AlertCircle, 
  FileCheck 
} from 'lucide-react';
import { getPdfUrl } from '../services/api';

import workerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

// SECURITY FIX: Set Worker URL locally via Vite asset bundle instead of external unpkg CDN
pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;

interface PdfViewerProps {
  documentId: string;
}

export const PdfViewer: React.FC<PdfViewerProps> = ({ documentId }) => {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [scale, setScale] = useState<number>(1.1);
  const [loadError, setLoadError] = useState<string | null>(null);

  const pdfUrl = getPdfUrl(documentId);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setPageNumber(1);
    setLoadError(null);
  };

  const onDocumentLoadError = (error: Error) => {
    console.error('Failed to load PDF document:', error);
    setLoadError(error.message || 'Error loading PDF document.');
  };

  const changePage = (offset: number) => {
    setPageNumber((prev) => Math.min(Math.max(prev + offset, 1), numPages || 1));
  };

  const handleZoom = (delta: number) => {
    setScale((prev) => Math.min(Math.max(Number((prev + delta).toFixed(2)), 0.5), 2.5));
  };

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
      {/* Toolbar Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-slate-50/80 px-4 py-3">
        {/* Document Info */}
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
          <FileCheck className="h-4 w-4 text-emerald-600" />
          <span>Document: <span className="font-bold text-slate-900">{documentId}.pdf</span></span>
          {numPages && (
            <span className="rounded bg-slate-200/80 px-2 py-0.5 text-slate-600">
              {numPages} {numPages === 1 ? 'page' : 'pages'}
            </span>
          )}
        </div>

        {/* Page Navigation */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => changePage(-1)}
            disabled={pageNumber <= 1}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition hover:bg-slate-100 hover:text-slate-900 disabled:opacity-40"
            title="Previous Page"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-xs font-medium text-slate-600">
            Page <span className="font-bold text-slate-900">{pageNumber}</span> of {numPages || '--'}
          </span>
          <button
            onClick={() => changePage(1)}
            disabled={!numPages || pageNumber >= numPages}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition hover:bg-slate-100 hover:text-slate-900 disabled:opacity-40"
            title="Next Page"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleZoom(-0.15)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
            title="Zoom Out"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <span className="w-12 text-center text-xs font-mono font-medium text-slate-700">
            {Math.round(scale * 100)}%
          </span>
          <button
            onClick={() => handleZoom(0.15)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
            title="Zoom In"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          <button
            onClick={() => setScale(1.1)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
            title="Reset Zoom"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* PDF View Canvas Container */}
      <div className="relative flex flex-1 items-center justify-center overflow-auto bg-slate-200/50 p-6">
        {loadError ? (
          <div className="flex max-w-md flex-col items-center justify-center gap-3 text-center">
            <AlertCircle className="h-10 w-10 text-rose-500" />
            <h3 className="text-base font-bold text-slate-900">PDF Document Unavailable</h3>
            <p className="text-xs text-slate-600">{loadError}</p>
          </div>
        ) : (
          <Document
            file={pdfUrl}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={onDocumentLoadError}
            loading={
              <div className="flex flex-col items-center gap-3">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
                <span className="text-xs font-medium text-slate-600">Loading document stream...</span>
              </div>
            }
            className="flex justify-center"
          >
            <Page
              pageNumber={pageNumber}
              scale={scale}
              /* Architectural Requirement: Disable renderTextLayer & renderAnnotationLayer to boost performance */
              renderTextLayer={false}
              renderAnnotationLayer={false}
              className="shadow-xl transition-all duration-200 rounded-lg overflow-hidden border border-slate-300 bg-white"
            />
          </Document>
        )}
      </div>
    </div>
  );
};
