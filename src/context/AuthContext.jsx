import { useState, useEffect } from 'react';
import { AuthContext } from './AuthContextValue';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Start as null
  const [prices, setPrices] = useState({ btc: 0, eth: 0 });
  const [loading, setLoading] = useState(false);
  const [transactions, setTransactions] = useState([]);

  const createLocalTransactionId = () => {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      return crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  };

  const login = () => {
    const newUser = { userName: "CryptoWhale" };
    setUser(newUser);
    localStorage.setItem("app_user", JSON.stringify(newUser));
  };

  const addTransaction = async (newTx) => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify(newTx),
        headers: { 'Content-type': 'application/json; charset=UTF-8' },
      });

      const savedTx = await response.json();
      const txWithLocalId = {
        ...savedTx,
        ...newTx,
        id: createLocalTransactionId(),
        apiId: savedTx.id,
      };

      setTransactions((prev) => [txWithLocalId, ...prev]);
      alert('Transaction Successful!');
    } catch (error) {
      console.error('Error posting data:', error);
    }
  };

  const removeTransaction = async (id) => {
    const target = transactions.find((item) => item.id === id);

    try {
      if (target?.apiId) {
        await fetch(`https://jsonplaceholder.typicode.com/posts/${target.apiId}`, {
          method: 'DELETE',
        });
      }

      setTransactions((prev) => prev.filter((item) => item.id !== id));
      alert('Transaction Deleted!');
    } catch (error) {
      console.error('Delete failed', error);
    }
  };

  const updateTransaction = async (id, updatedData) => {
    const target = transactions.find((item) => item.id === id);
    let patchedData = null;

    try {
      if (target?.apiId) {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${target.apiId}`, {
          method: 'PATCH',
          body: JSON.stringify(updatedData),
          headers: { 'Content-type': 'application/json' },
        });

        patchedData = await response.json();
      }

      setTransactions((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                ...patchedData,
                ...updatedData,
                id: item.id,
                apiId: item.apiId,
              }
            : item
        )
      );
    } catch (error) {
      console.error('Update failed', error);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("app_user");
  };

  const fetchPrices = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd');
      const data = await response.json();
      setPrices({
        btc: data.bitcoin.usd,
        eth: data.ethereum.usd
      });
    } catch (error) {
      console.error("Error fetching prices:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchPrices();
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, prices, loading, fetchPrices, login, logout, transactions, addTransaction, removeTransaction, updateTransaction }}>
      {children}
    </AuthContext.Provider>
  );
};