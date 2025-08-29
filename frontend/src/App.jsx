import { useEffect, useState } from 'react'
import TransactionTable from './components/TransactionTable'
import TransactionModal from './components/TransactionModal'
import { fetchTransactions, createTransaction } from './api/transactions'

export default function App() {
  const [transactions, setTransactions] = useState([])
  const [open, setOpen] = useState(false)

//Fetch all transactions on mount
  useEffect(() => {
    fetchTransactions()
      .then(setTransactions)
      .catch((err) => {
        console.error(err)
        alert('Unable to load transactions from the server')
      })
  }, [])

  const handleOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)

  // Submiting new transcation fetches data from server again to display real data
  const handleSubmitModal = async (payload) => {
    try {
      await createTransaction(payload)
      const fresh = await fetchTransactions()
      setTransactions(fresh)
      setOpen(false)
    } catch (err) {
      console.error(err)
      alert('Could not save the transaction')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="border-b bg-white">
        <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Transaction Management</h1>
          <button
            type="button"
            className="rounded-xl bg-black text-white px-4 py-2 hover:opacity-90"
            onClick={handleOpen}
          >
            Add Transaction
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6">
        <TransactionTable transactions={transactions} />
      </main>

      <TransactionModal
        open={open}
        onClose={handleClose}
        onSubmit={handleSubmitModal}
      />
    </div>
  )
}
