import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import AddTransaction from './components/AddTransaction';
import TransactionList from './components/TransactionList';

const data = [
  { day: 'Mon', balance: 2200 },
  { day: 'Tue', balance: 3400 },
  { day: 'Wed', balance: 2800 },
  { day: 'Thu', balance: 4500 },
  { day: 'Fri', balance: 4100 },
  { day: 'Sat', balance: 5800 },
  { day: 'Sun', balance: 7200 },
];

const BalanceChart = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mt-6 h-80">
        <h3 className="text-lg font-bold mb-4 text-slate-800">Portfolio Performance</h3>

        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#94a3b8', fontSize: 12 }}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Line
              type="monotone"
              dataKey="balance"
              stroke="#2563eb"
              strokeWidth={3}
              dot={{ r: 4, fill: '#2563eb' }}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <AddTransaction />
      <TransactionList />
    </div>
  );
};

export default BalanceChart;