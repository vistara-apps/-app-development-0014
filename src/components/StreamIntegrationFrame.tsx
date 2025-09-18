import React from 'react';
import { PredictionMarket } from '../types';
import { MarketCard } from './MarketCard';
import { ExternalLink } from 'lucide-react';

interface StreamIntegrationFrameProps {
  markets: PredictionMarket[];
  variant?: 'default';
  onBet?: (marketId: string, outcome: string, amount: number) => void;
}

export const StreamIntegrationFrame: React.FC<StreamIntegrationFrameProps> = ({
  markets,
  variant = 'default',
  onBet
}) => {
  const activeMarkets = markets.filter(m => m.status === 'active');

  return (
    <div className="glass rounded-lg p-4 shadow-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Live Stream Markets</h3>
        <ExternalLink size={16} className="text-gray-400" />
      </div>
      
      {activeMarkets.length > 0 ? (
        <div className="space-y-4">
          {activeMarkets.slice(0, 2).map((market) => (
            <MarketCard
              key={market.marketId}
              market={market}
              variant="active"
              onBet={onBet}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-400">
          <p>No active markets for this stream</p>
        </div>
      )}
    </div>
  );
};