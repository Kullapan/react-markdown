import React, { useState, useCallback, useMemo, Suspense, lazy } from 'react';
import useSWR, { useSWRConfig } from 'swr';
import { Header } from './components/Header';
import { fetchSummaryApi, FetchSummaryResult } from './services/api';
import { SummaryState } from './types/pdf';
import { Loader2, FileText, LayoutGrid, CheckCircle2 } from 'lucide-react';

// Code Splitting for heavy rendering modules
const PdfViewer = lazy(() => import('./components/PdfViewer').then(m => ({ default: m.PdfViewer })));
const SummaryModal = lazy(() => import('./components/SummaryModal').then(m => ({ default: m.SummaryModal })));

export const App: React.FC = () => {
  const [documentId, setDocumentId] = useState<string>('sample');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const { cache } = useSWRConfig();

  // SWR for client-side data fetching, automatic deduplication and caching (client-swr-dedup)
  const { data: summaryResult, error, isLoading, isValidating, mutate } = useSWR<FetchSummaryResult>(
    isModalOpen ? documentId : null,
    fetchSummaryApi,
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000,
    }
  );

  // Derived state memoized to maintain stable object reference (rerender-simple-expression-in-memo)
  const currentSummaryState: SummaryState = useMemo(() => {
    if (!isModalOpen && !summaryResult) {
      const cached = cache.get(documentId)?.data as FetchSummaryResult | undefined;
      if (cached) {
        return {
          data: cached.markdownText,
          meta: cached.meta,
          isLoading: false,
          error: null,
          fetchedAt: Date.now(),
        };
      }
    }

    return {
      data: summaryResult?.markdownText || null,
      meta: summaryResult?.meta || null,
      isLoading: isLoading || isValidating,
      error: error ? (error instanceof Error ? error.message : 'Failed to fetch summary') : null,
      fetchedAt: summaryResult ? Date.now() : null,
    };
  }, [isModalOpen, summaryResult, cache, documentId, isLoading, isValidating, error]);

  const handleOpenSummaryModal = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const handleCloseSummaryModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const handleDocumentChange = useCallback((newDocId: string) => {
    setDocumentId(newDocId);
    setIsModalOpen(false);
  }, []);

  const handleRefreshSummary = useCallback(() => {
    mutate();
  }, [mutate]);

  const isDocCached = useCallback((id: string) => {
    const cachedEntry = cache.get(id) as { data?: FetchSummaryResult } | undefined;
    return Boolean(cachedEntry?.data);
  }, [cache]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-slate-900">
      {/* Top Application Header */}
      <Header
        onOpenSummary={handleOpenSummaryModal}
        isSummaryCached={Boolean(currentSummaryState.data)}
        isFetchingSummary={currentSummaryState.isLoading}
      />

      {/* Main Workspace Area */}
      <main className="flex flex-1 flex-col p-4 sm:p-6 lg:p-8">
        {/* Document Selector & Controls Bar */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center gap-3">
            <LayoutGrid className="h-5 w-5 text-indigo-600" />
            <div>
              <span className="text-xs font-semibold text-slate-500">Select Document Scenario:</span>
              <div className="mt-1 flex items-center gap-2">
                {[
                  { id: 'sample', label: 'Architecture Review' },
                  { id: '1', label: 'Financial Report Q2' },
                  { id: 'demo', label: 'Security Audit' }
                ].map((doc) => (
                  <button
                    key={doc.id}
                    onClick={() => handleDocumentChange(doc.id)}
                    className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      documentId === doc.id
                        ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/20'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900'
                    }`}
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>{doc.label} (#{doc.id}.pdf)</span>
                    {isDocCached(doc.id) && (
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-600">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="font-medium">Theme: <span className="font-bold text-slate-900">Light Mode</span></span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-indigo-500" />
              <span className="font-medium">Worker CDN: <span className="font-bold text-slate-900">Active</span></span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-purple-500" />
              <span className="font-medium">Lazy Fetching (SWR): <span className="font-bold text-slate-900">Enabled</span></span>
            </div>
          </div>
        </div>

        {/* PDF Document Canvas View */}
        <div className="flex-1">
          <Suspense
            fallback={
              <div className="flex h-96 flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
                <p className="text-xs font-medium text-slate-600">Loading PdfViewer chunk...</p>
              </div>
            }
          >
            <PdfViewer documentId={documentId} />
          </Suspense>
        </div>
      </main>

      {/* Lazy-Loaded AI Summary Modal */}
      <Suspense fallback={null}>
        <SummaryModal
          isOpen={isModalOpen}
          onClose={handleCloseSummaryModal}
          documentId={documentId}
          summaryState={currentSummaryState}
          onRefreshSummary={handleRefreshSummary}
        />
      </Suspense>
    </div>
  );
};

export default App;
