import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContextValue';

const AddTransaction = () => {
  const { addTransaction } = useContext(AuthContext);
  const [coin, setCoin] = useState('');
  const [details, setDetails] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!coin || !details) return alert('Fill all fields');

    const newRecord = {
      title: coin,
      body: details,
      userId: 1,
    };

    addTransaction(newRecord);
    setCoin('');
    setDetails('');
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-white shadow-md rounded-xl mt-6">
      <h3 className="font-bold mb-4 text-gray-700 text-lg">New Transaction</h3>
      <div className="flex flex-col gap-3">
        <input 
          type="text" placeholder="Coin Name (e.g. Bitcoin)" 
          className="border p-2 rounded"
          value={coin} onChange={(e) => setCoin(e.target.value)}
        />
        <textarea
          rows={4}
          placeholder="Enter transaction details"
          className="border p-2 rounded resize-none"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />
        <button type="submit" className="bg-blue-600 text-white py-2 rounded font-bold hover:bg-blue-700 transition">
          Record Transaction
        </button>
      </div>
    </form>
  );
};

export default AddTransaction;