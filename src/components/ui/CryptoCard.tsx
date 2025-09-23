import { ArrowUpRight, ArrowDownRight } from "lucide-react";

interface CryptoCardProps {
  name: string;       // Ethereum
  symbol: string;     // ETH
  type: string;       // Proof of Stake
  rewardRate: number; // 34.82
  change: number;     // 8.12
  value: string;      // +$2,436 ou -$649
  icon: string;       // caminho da imagem ou svg
}

export const CryptoCard = ({
  name,
  symbol,
  type,
  rewardRate,
  change,
  value,
  icon,
}: CryptoCardProps) => {
  const isPositive = change >= 0;

  return (
    <div className="bg-[#141325] text-white rounded-2xl shadow-md p-4 w-full max-w-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <img src={icon} alt={symbol} className="w-8 h-8 rounded-full" />
          <div>
            <h3 className="font-semibold">{name} ({symbol})</h3>
            <p className="text-xs text-gray-400">{type}</p>
          </div>
        </div>
        <ArrowUpRight className="w-4 h-4 text-gray-400" />
      </div>

      {/* Reward */}
      <div>
        <p className="text-xs text-gray-400">Reward rate</p>
        <h2 className="text-2xl font-bold">{rewardRate}%</h2>
        <p
          className={`flex items-center gap-1 text-sm font-medium ${
            isPositive ? "text-green-400" : "text-red-400"
          }`}
        >
          {isPositive ? (
            <ArrowUpRight size={14} />
          ) : (
            <ArrowDownRight size={14} />
          )}
          {change}%
        </p>
      </div>

      {/* Value */}
      <div>
        <p className={isPositive ? "text-green-400" : "text-red-400"}>{value}</p>
      </div>
    </div>
  );
};
