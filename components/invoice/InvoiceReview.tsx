"use client";

import { useState } from "react";
import { OverBillBanner } from "./OverBillBanner";
import { InvoiceViewer } from "./InvoiceViewer";
import { InvoiceFields } from "./InvoiceFields";

export function InvoiceReview() {
  const [overBill, setOverBill] = useState(true);

  return (
    <div className="flex h-[calc(100vh-3.5rem)] flex-col">
      {overBill && <OverBillBanner />}

      <div className="flex flex-1 overflow-hidden">
        {/* LEFT: PDF */}
        <div className="w-1/2 border-r bg-gray-100">
          <InvoiceViewer />
        </div>

        {/* RIGHT: FORM */}
        <div className="w-1/2 overflow-auto p-4">
          <InvoiceFields />
        </div>
      </div>

      {/* ACTION BAR */}
      <div className="border-t bg-white p-3 flex justify-end gap-2">
        <button className="px-3 py-2 text-sm border rounded">
          Save Rule
        </button>

        <button className="px-3 py-2 text-sm border rounded">
          Flag Duplicate
        </button>

        <button className="px-4 py-2 text-sm bg-black text-white rounded">
          Send to NetSuite
        </button>
      </div>
    </div>
  );
}