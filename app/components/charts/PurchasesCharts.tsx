'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface Props {
  pending: number;
  paid: number;
  failed: number;
}

export const PurchasesChart = ({ pending, paid, failed }: Props) => {
  const data = [
    { name: 'Payés', value: paid, color: '#10b981' },
    { name: 'En attente', value: pending, color: '#f59e0b' },
    { name: 'Échoués', value: failed, color: '#ef4444' },
  ];

  // Custom label avec vérification de type
  const renderLabel = (entry: any) => {
    const percent = entry.percent;
    const name = entry.name;
    if (percent !== undefined) {
      return `${name}: ${(percent * 100).toFixed(0)}%`;
    }
    return name;
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-4">Répartition des achats</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={renderLabel}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};