'use client';

interface Props {
  totalRevenue: number; // en centimes
}

export const RevenueDisplay = ({ totalRevenue }: Props) => {
  const revenueInEuros = (totalRevenue / 100).toFixed(2);

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-2">Revenu total</h3>
      <div className="flex items-baseline gap-2">
        <span className="text-4xl font-bold text-green-600">{revenueInEuros}</span>
        <span className="text-xl text-gray-600">€</span>
      </div>
      <p className="text-sm text-gray-500 mt-2">
        Depuis le début
      </p>
    </div>
  );
};