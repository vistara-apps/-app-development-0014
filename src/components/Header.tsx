import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { TrendingUp, Coins } from 'lucide-react';

interface HeaderProps {
  tokenBalance?: number;
}

export const Header: React.FC<HeaderProps> = ({ tokenBalance = 0 }) => {
  return (
    <header className="w-full bg-surface/50 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-[600px] mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-md flex items-center justify-center">
            <TrendingUp size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold gradient-text">CreatorBet</h1>
            <p className="text-xs text-gray-400">Predict • Engage • Earn</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="hidden sm:flex items-center space-x-2 bg-surface/80 rounded-lg px-3 py-2">
            <Coins size={16} className="text-accent" />
            <span className="text-sm font-medium">{tokenBalance.toFixed(2)} CB</span>
          </div>
          <ConnectButton />
        </div>
      </div>
    </header>
  );
};