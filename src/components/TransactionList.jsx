import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContextValue';
import { motion, AnimatePresence } from 'framer-motion';

const TransactionList = () => {
  const { transactions, removeTransaction, updateTransaction } = useContext(AuthContext);
  const [editingId, setEditingId] = useState(null);
  const [editCoin, setEditCoin] = useState('');
  const [editDetails, setEditDetails] = useState('');
  const MotionDiv = motion.div;

  const startEditing = (tx) => {
    setEditingId(tx.id);
    setEditCoin(tx.title || '');
    setEditDetails(tx.body || '');
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditCoin('');
    setEditDetails('');
  };

  const saveEdit = async (id) => {
    if (!editCoin || !editDetails) {
      alert('Fill all fields');
      return;
    }

    await updateTransaction(id, { title: editCoin, body: editDetails });
    cancelEditing();
  };

  return (
    <div className="mt-8 space-y-4">
      <AnimatePresence>
        {transactions.map((tx) => (
          <MotionDiv
            key={tx.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className="p-4 bg-white border rounded-lg shadow-sm"
          >
            {editingId === tx.id ? (
              <div className="space-y-3">
                <input
                  type="text"
                  className="w-full border p-2 rounded"
                  value={editCoin}
                  onChange={(e) => setEditCoin(e.target.value)}
                />
                <textarea
                  rows={3}
                  className="w-full border p-2 rounded resize-none"
                  value={editDetails}
                  onChange={(e) => setEditDetails(e.target.value)}
                />
                <div className="flex gap-2 justify-end">
                  <button
                    onClick={() => saveEdit(tx.id)}
                    className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                  >
                    Save
                  </button>
                  <button
                    onClick={cancelEditing}
                    className="bg-slate-200 text-slate-700 px-3 py-1 rounded hover:bg-slate-300"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h4 className="font-bold">{tx.title}</h4>
                  <p className="text-sm text-gray-500 whitespace-pre-line">{tx.body}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => startEditing(tx)}
                    className="bg-slate-100 text-slate-700 px-3 py-1 rounded hover:bg-slate-200"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => removeTransaction(tx.id)}
                    className="bg-red-50 text-red-500 p-2 rounded hover:bg-red-100"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            )}
          </MotionDiv>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default TransactionList;