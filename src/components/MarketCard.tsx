import React, { useState } from 'react';
import { PredictionMarket } from '../types';
import { Clock, Users, TrendingUp, Coins } from 'lucide-react';
import { BettingButton } from './BettingButton';

interface MarketCardProps {
  market: PredictionMarket;
  variant?: 'active' | 'closed';
  onBet?: (marketId: string, outcome: string, amount: number) => void;
}

export const MarketCard: React.FC<MarketCardProps> = ({
  market,
  variant = 'active',
  onBet
}) => {
  const [selectedOutcome, setSelectedOutcome] = useState<string | null>(null);
  const [betAmount, setBetAmount] = useState<string>('');

  const handleBet = () => {
    if (selectedOutcome && betAmount && onBet) {
      onBet(market.marketId, selectedOutcome, parseFloat(betAmount));
      setSelectedOutcome(null);
      setBetAmount('');
    }
  };

  const isActive = variant === 'active' && market.status === 'active';
  const timeRemaining = new Date(market.closingTime).getTime() - new Date().getTime();
  const hoursRemaining = Math.max(0, Math.floor(timeRemaining / (1000 * 60 * 60)));

  return (
    <div className="glass rounded-lg p-4 sm:p-6 shadow-card animate-fade-in">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-2">{market.title}</h3>
          <div className="flex items-center space-x-4 text-sm text-gray-400">
            <div className="flex items-center space-x-1">
              <Clock size={14} />
              <span>{isActive ? `${hoursRemaining}h left` : 'Closed'}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Coins size={14} />
              <span>{market.totalPool} CB pool</span>
            </div>
          </div>
        </div>
        <div className={`px-2 py-1 rounded text-xs font-medium ${
          isActive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
        }`}>
          {market.status}
        </div>
      </div>

      <div className="space-y-3">
        {market.outcomeOptions.map((option, index) => (
          <div
            key={option}
            className={`p-3 rounded-md border cursor-pointer transition-all ${
              selectedOutcome === option
                ? 'border-accent bg-accent/10'
                : 'border-white/20 bg-surface/30 hover:border-white/40'
            }`}
            onClick={() => isActive && setSelectedOutcome(option)}
          >
            <div className="flex items-center justify-between">
              <span className="font-medium">{option}</span>
              <div className="flex items-center space-x-2">
                <span className="text-accent font-bold">{market.odds[index]}x</span>
                <TrendingUp size={14} className="text-accent" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {isActive && selectedOutcome && (
        <div className="mt-4 p-4 bg-surface/50 rounded-md space-y-3 animate-slide-up">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">Selected:</span>
            <span className="font-medium text-accent">{selectedOutcome}</span>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm text-gray-400">Bet Amount (CB)</label>
            <input
              type="number"
              value={betAmount}
              onChange={(e) => setBetAmount(e.target.value)}
              placeholder="Enter amount"
              className="w-full bg-bg border border-white/20 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:border-accent focus:outline-none"
            />
          </div>

          <div className="flex space-x-2">
            <BettingButton
              variant="secondary"
              onClick={() => {
                setSelectedOutcome(null);
                setBetAmount('');
              }}
              className="flex-1"
            >
              Cancel
            </BettingButton>
            <BettingButton
              variant="primary"
              onClick={handleBet}
              disabled={!betAmount || parseFloat(betAmount) <= 0}
              className="flex-1"
            >
              Place Bet
            </BettingButton>
          </div>
        </div>
      )}
    </div>
  );
};