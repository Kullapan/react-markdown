import DOMPurify from 'dompurify';

/**
 * Utility for exporting formatted Markdown HTML content to a clean, printable PDF document.
 * Security: innerHTML is sanitized via DOMPurify before injection to prevent XSS.
 */
export const exportMarkdownToPdf = (documentId: string, elementId: string): void => {
  const contentElement = document.getElementById(elementId);
  if (!contentElement) {
    return; // Silently fail — avoid leaking element info in production
  }

  // SECURITY: Sanitize innerHTML to strip any potential script tags or event handlers
  // before injecting into the popup window context.
  const sanitizedHtml = DOMPurify.sanitize(contentElement.innerHTML, {
    ALLOWED_TAGS: [
      'h1','h2','h3','h4','p','ul','ol','li',
      'table','thead','tbody','tr','th','td',
      'blockquote','code','pre','strong','em','br','hr',
      'span','div','a'
    ],
    ALLOWED_ATTR: ['class', 'id', 'href'],
    FORBID_TAGS: ['script', 'iframe', 'object', 'embed', 'form', 'input'],
    FORBID_ATTR: ['onerror', 'onload', 'onclick', 'onmouseover', 'style'],
  });

  // Build the full HTML document string
  const title = `AI_Summary_${documentId.toUpperCase()}_${new Date().toISOString().split('T')[0]}`;
  const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'unsafe-inline';">
        <title>${title}</title>
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
        <style>
          @page { size: A4; margin: 20mm; }
          body {
            font-family: 'Inter', system-ui, -apple-system, sans-serif;
            color: #0f172a; background-color: #ffffff;
            line-height: 1.6; margin: 0; padding: 0;
            -webkit-print-color-adjust: exact; print-color-adjust: exact;
          }
          .pdf-header {
            display: flex; align-items: center; justify-content: space-between;
            border-bottom: 2px solid #6366f1; padding-bottom: 12px; margin-bottom: 24px;
          }
          .pdf-title { font-size: 18px; font-weight: 700; color: #1e1b4b; margin: 0; }
          .pdf-badge {
            display: inline-block; background-color: #e0e7ff; color: #4338ca;
            font-size: 11px; font-weight: 600; padding: 4px 10px; border-radius: 9999px;
          }
          .pdf-meta { font-size: 12px; color: #64748b; margin-bottom: 20px; }
          h1 { font-size: 22px; font-weight: 700; color: #0f172a; margin-top: 24px; margin-bottom: 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; }
          h2 { font-size: 17px; font-weight: 700; color: #1e293b; margin-top: 20px; margin-bottom: 10px; }
          h3 { font-size: 15px; font-weight: 600; color: #334155; margin-top: 16px; margin-bottom: 8px; }
          p { margin-top: 0; margin-bottom: 12px; font-size: 13px; color: #334155; }
          blockquote {
            border-left: 4px solid #6366f1; background-color: #f8fafc;
            margin: 16px 0; padding: 10px 16px; font-size: 13px; color: #475569;
            border-radius: 0 8px 8px 0;
          }
          table { width: 100%; border-collapse: collapse; margin: 18px 0; font-size: 12px; }
          th { background-color: #f1f5f9; color: #1e293b; font-weight: 600; text-align: left; padding: 8px 12px; border: 1px solid #cbd5e1; }
          td { padding: 8px 12px; border: 1px solid #e2e8f0; color: #334155; }
          tr:nth-child(even) { background-color: #f8fafc; }
          code { font-family: monospace; background-color: #f1f5f9; color: #4f46e5; padding: 2px 6px; border-radius: 4px; font-size: 12px; }
          pre { background-color: #0f172a; color: #f8fafc; padding: 14px; border-radius: 8px; overflow-x: auto; font-size: 12px; margin: 16px 0; }
          pre code { background-color: transparent; color: inherit; padding: 0; }
          ul, ol { margin-top: 0; margin-bottom: 14px; padding-left: 20px; font-size: 13px; color: #334155; }
          li { margin-bottom: 4px; }
          .pdf-footer { margin-top: 30px; padding-top: 12px; border-top: 1px solid #e2e8f0; text-align: center; font-size: 10px; color: #94a3b8; }
        </style>
      </head>
      <body>
        <div class="pdf-header">
          <h1 class="pdf-title">DocuMind AI Document Analysis Summary</h1>
          <span class="pdf-badge">CONFIDENTIAL</span>
        </div>
        <div class="pdf-meta">
          <strong>Document Target:</strong> ${documentId}.pdf &nbsp;|&nbsp;
          <strong>Generated Date:</strong> ${new Date().toLocaleDateString()} &nbsp;|&nbsp;
          <strong>Engine:</strong> React 18 + Spring Boot AI Pipeline
        </div>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin-bottom: 20px;" />

        <div class="pdf-content">
          ${sanitizedHtml}
        </div>

        <div class="pdf-footer">
          Generated automatically by DocuMind AI Export Engine &bull; Page 1 of 1
        </div>

        <script>
          window.onload = function() {
            setTimeout(function() { window.print(); }, 300);
          };
        </script>
      </body>
    </html>
  `;

  // SECURITY: Use Blob URL instead of document.write() to avoid deprecated API
  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const blobUrl = URL.createObjectURL(blob);
  const printWindow = window.open(blobUrl, '_blank', 'width=900,height=800');

  if (!printWindow) {
    URL.revokeObjectURL(blobUrl);
    alert('Please allow popups to export the PDF summary document.');
    return;
  }

  // Revoke the Blob URL after the window has loaded to free memory
  printWindow.addEventListener('load', () => {
    URL.revokeObjectURL(blobUrl);
  });
};
