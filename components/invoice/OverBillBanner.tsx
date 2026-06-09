export function OverBillBanner() {
  return (
    <div className="bg-yellow-100 border-b border-yellow-300 p-3 text-sm">
      ⚠ Invoice exceeds remaining PO balance. Over-bill action required.
    </div>
  );
}