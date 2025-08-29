export default function TransactionTable({ transactions = [] }) {
  const badge = (status) => {
    const classes = {
      Pending: 'bg-yellow-100 text-yellow-800 ring-yellow-300',
      Settled: 'bg-green-100 text-green-800 ring-green-300',
      Failed:  'bg-red-100 text-red-800 ring-red-300',
    };
    const cls = classes[status] ?? 'bg-gray-100 text-gray-800 ring-gray-300';
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ring-1 ${cls}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm bg-white">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-200 text-gray-600">
          <tr>
            <th className="px-4 py-3 text-left">Transaction Date</th>
            <th className="px-4 py-3 text-left">Account Number</th>
            <th className="px-4 py-3 text-left">Account Holder Name</th>
            <th className="px-4 py-3 text-left">Amount</th>
            <th className="px-4 py-3 text-left">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {transactions.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-4 py-6 text-center text-gray-500">
                No transactions yet.
              </td>
            </tr>
          ) : (
            transactions.map((transaction, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-4 py-3">{transaction.date}</td>
                <td className="px-4 py-3 font-mono">{transaction.account_number}</td>
                <td className="px-4 py-3">{transaction.account_holder_name}</td>
                <td className="px-4 py-3">{Number(transaction.amount).toFixed(2)}</td>
                <td className="px-4 py-3">{badge(transaction.status)}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}