import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { 
  X, 
  Sparkles, 
  Loader2, 
  AlertCircle, 
  Copy, 
  Check, 
  RefreshCw, 
  Code, 
  FileText, 
  CheckCircle2, 
  Clock, 
  Globe,
  Download
} from 'lucide-react';
import { SummaryState } from '../types/pdf';
import { exportMarkdownToPdf } from '../utils/pdfExport';

interface SummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  documentId: string;
  summaryState: SummaryState;
  onRefreshSummary: () => void;
}

export const SummaryModal: React.FC<SummaryModalProps> = ({
  isOpen,
  onClose,
  documentId,
  summaryState,
  onRefreshSummary,
}) => {
  const [activeTab, setActiveTab] = useState<'formatted' | 'raw'>('formatted');
  const [copied, setCopied] = useState(false);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyMarkdown = () => {
    if (summaryState.data) {
      navigator.clipboard.writeText(summaryState.data);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleExportPdf = () => {
    exportMarkdownToPdf(documentId, 'markdown-modal-content');
  };

  const meta = summaryState.meta;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog Card (Light Mode Theme) */}
      <div className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl transition-all">
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/80 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-500/20">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">AI Document Insights & Response Inspector</h2>
              <p className="text-xs text-slate-500">
                Summary for <span className="font-semibold text-slate-700">{documentId}.pdf</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {summaryState.data && (
              <>
                {/* Export PDF Button */}
                <button
                  onClick={handleExportPdf}
                  className="flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 shadow-xs transition hover:bg-indigo-100 hover:text-indigo-900"
                  title="Export Formatted Summary to PDF"
                >
                  <Download className="h-3.5 w-3.5 text-indigo-600" />
                  <span>Export PDF</span>
                </button>

                {/* Copy Markdown Payload Button */}
                <button
                  onClick={handleCopyMarkdown}
                  className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-xs transition hover:bg-slate-50 hover:text-slate-900"
                  title="Copy Raw Markdown"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5 text-slate-500" />}
                  <span>{copied ? 'Copied!' : 'Copy Payload'}</span>
                </button>
              </>
            )}

            <button
              onClick={onRefreshSummary}
              disabled={summaryState.isLoading}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition hover:bg-slate-50 hover:text-slate-900 disabled:opacity-50"
              title="Force Refresh Summary"
            >
              <RefreshCw className={`h-4 w-4 ${summaryState.isLoading ? 'animate-spin' : ''}`} />
            </button>

            <button
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-100/70 px-6 py-2">
          <button
            onClick={() => setActiveTab('formatted')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              activeTab === 'formatted'
                ? 'bg-white text-indigo-600 shadow-xs border border-slate-200'
                : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900'
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Formatted Markdown</span>
          </button>

          <button
            onClick={() => setActiveTab('raw')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              activeTab === 'raw'
                ? 'bg-white text-indigo-600 shadow-xs border border-slate-200'
                : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900'
            }`}
          >
            <Code className="h-3.5 w-3.5" />
            <span>Real API Response (Raw Payload)</span>
            {meta && (
              <span className="ml-1 rounded-full bg-emerald-100 px-1.5 py-0.2 text-[10px] font-bold text-emerald-800">
                {meta.status} OK
              </span>
            )}
          </button>
        </div>

        {/* Modal Content Body */}
        <div className="flex-1 overflow-y-auto bg-slate-50 p-6 sm:p-8">
          {summaryState.isLoading ? (
            <div className="flex h-64 flex-col items-center justify-center gap-3">
              <Loader2 className="h-10 w-10 animate-spin text-indigo-600" />
              <p className="text-sm font-medium text-slate-800">Fetching Real API Response from Spring Boot...</p>
              <p className="text-xs text-slate-500">Parsing plain text payload over REST endpoint</p>
            </div>
          ) : summaryState.error ? (
            <div className="flex h-64 flex-col items-center justify-center gap-3 text-center">
              <AlertCircle className="h-10 w-10 text-rose-500" />
              <h3 className="text-base font-bold text-slate-900">Failed to Load Summary</h3>
              <p className="text-xs text-slate-600">{summaryState.error}</p>
              <button
                onClick={onRefreshSummary}
                className="mt-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                Retry Request
              </button>
            </div>
          ) : summaryState.data ? (
            activeTab === 'formatted' ? (
              /* ARCHITECTURAL MANDATE: Markdown components MUST be styled with @tailwindcss/typography `prose prose-slate` */
              <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
                <article 
                  id="markdown-modal-content"
                  className="prose prose-slate max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-indigo-600 prose-pre:bg-slate-900 prose-pre:text-slate-100"
                >
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {summaryState.data}
                  </ReactMarkdown>
                </article>
              </div>
            ) : (
              /* Real API Response Raw Inspector View */
              <div className="flex flex-col gap-4">
                {/* HTTP Metadata Cards */}
                {meta && (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                        <CheckCircle2 className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-[11px] font-semibold text-slate-500">HTTP Status</div>
                        <div className="text-xs font-bold text-slate-900">{meta.status} {meta.statusText}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                        <Globe className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-[11px] font-semibold text-slate-500">Content-Type</div>
                        <div className="text-xs font-mono font-bold text-slate-900">{meta.contentType}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
                        <Clock className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-[11px] font-semibold text-slate-500">Latency / Response Time</div>
                        <div className="text-xs font-mono font-bold text-slate-900">{meta.responseTimeMs} ms</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* API Request Endpoint Info */}
                {meta && (
                  <div className="rounded-xl border border-slate-200 bg-slate-900 px-4 py-2.5 font-mono text-xs text-slate-300 flex items-center gap-2">
                    <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-bold text-emerald-400">GET</span>
                    <span className="truncate">{meta.url}</span>
                  </div>
                )}

                {/* Raw Body Payload View */}
                <div className="relative rounded-xl border border-slate-200 bg-slate-900 p-4 shadow-inner">
                  <div className="mb-2 text-xs font-mono font-semibold text-slate-400 border-b border-slate-800 pb-2">
                    // RAW RESPONSE BODY PAYLOAD (text/plain;charset=UTF-8)
                  </div>
                  <pre className="overflow-x-auto font-mono text-xs text-emerald-300 leading-relaxed whitespace-pre-wrap">
                    {summaryState.data}
                  </pre>
                </div>
              </div>
            )
          ) : null}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50/90 px-6 py-3 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Backend REST Endpoint: <code className="text-indigo-600 font-bold">/api/summary/{documentId}</code>
          </span>
          <button
            onClick={onClose}
            className="rounded-lg bg-slate-200 px-4 py-1.5 font-medium text-slate-700 transition hover:bg-slate-300"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
