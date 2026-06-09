export default function AccrualsPage() {
  return (
    <div>
      <h1 className="text-lg font-semibold mb-4">
        Accruals
      </h1>

      <table className="w-full border text-sm">
        <thead>
          <tr className="bg-gray-100">
            <th>Category</th>
            <th>Vendor</th>
            <th>Amount</th>
            <th>Confidence</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Category 1</td>
            <td>ABC Corp</td>
            <td>$5,000</td>
            <td>High</td>
            <td>Accept</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}