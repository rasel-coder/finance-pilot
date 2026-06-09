export function InvoiceFields() {
  return (
    <div className="space-y-4">
      <Field label="Vendor" value="ABC Corp" />
      <Field label="Invoice #" value="INV-1029" />
      <Field label="Amount" value="$12,400" />

      <Divider />

      <Field label="Requestor" value="John Doe" />
      <Field label="Approval 1" value="Manager A" />
      <Field label="Approval 2" value="CFO" />

      <button className="text-sm text-blue-600">
        + Add Approval 3–5
      </button>
    </div>
  );
}

function Field({ label, value }: any) {
  return (
    <div>
      <div className="text-xs text-gray-500">{label}</div>
      <div className="text-sm font-medium">{value}</div>
    </div>
  );
}

function Divider() {
  return <div className="border-t my-3" />;
}