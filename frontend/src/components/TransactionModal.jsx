import { useEffect, useState } from 'react'

export default function TransactionModal({ open, onClose, onSubmit }) {
  const [form, setForm] = useState({
    date: '',
    account_number: '',
    account_holder_name: '',
    amount: '',
  })
// Reset modal input fields once the modal is closed
  useEffect(() => {
    if (!open) {
      setForm({
        date: '',
        account_number: '',
        account_holder_name: '',
        amount: '',
      })
    }
  }, [open])

  if (!open) return null

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.date || !form.account_number || !form.account_holder_name || !form.amount) {
      alert('Please fill in all fields.')
      return
    }
    const payload = {
      ...form,
      amount: Number(form.amount),
    }
    onSubmit?.(payload)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" aria-modal="true" role="dialog">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Card */}
      <div className="relative z-10 w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Add Transaction</h2>
          <button
            onClick={onClose}
            className="rounded-md px-2 py-1 text-gray-500 hover:bg-gray-100"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="block text-sm font-medium text-gray-700">Transaction Date</span>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
              required
            />
          </label>

          <label className="block">
            <span className="block text-sm font-medium text-gray-700">Account Number</span>
            <input
              type="text"
              name="account_number"
              placeholder="1234-5678-9012"
              pattern="^\d{4}-\d{4}-\d{4}$"
              value={form.account_number}
              onChange={handleChange}
              title="1234-1234-1234"
              className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
              required
            />
          </label>

          <label className="block">
            <span className="block text-sm font-medium text-gray-700">Account Holder Name</span>
            <input
              type="text"
              name="account_holder_name"
              placeholder="John Doe"
              value={form.account_holder_name}
              pattern="^[A-Za-zČčĆćŠšĐđŽž\s]+$"
              title="Use only letters"
              onChange={handleChange}
              className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
              required
            />
          </label>

          <label className="block">
            <span className="block text-sm font-medium text-gray-700">Amount</span>
            <input
              type="number"
              name="amount"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={form.amount}
              onChange={handleChange}
              className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
              required
            />
          </label>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-gray-300 px-4 py-2 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-black px-4 py-2 text-white hover:opacity-90"
            >
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}