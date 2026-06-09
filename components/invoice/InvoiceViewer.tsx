"use client";

import { Document, Page } from "react-pdf";

export function InvoiceViewer() {
  return (
    <div className="h-full overflow-auto p-2">
      <Document file="/sample-invoice.pdf">
        <Page pageNumber={1} />
      </Document>
    </div>
  );
}