import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { MarketCard } from './components/MarketCard';
import { CreatorProfileHeader } from './components/CreatorProfileHeader';
import { CreateMarketForm } from './components/CreateMarketForm';
import { StreamIntegrationFrame } from './components/StreamIntegrationFrame';
import { usePaymentContext } from './hooks/usePaymentContext';
import { mockCreators, mockMarkets, mockParticipant } from './data/mockData';
import { PredictionMarket, MarketBet } from './types';
import { BarChart3, Plus, Activity } from 'lucide-react';
import { useAccount } from 'wagmi';

function App() {
  const [markets, setMarkets] = useState<PredictionMarket[]>(mockMarkets);
  const [activeTab, setActiveTab] = useState<'markets' | 'create' | 'dashboard'>('markets');
  const [userBets, setUserBets] = useState<MarketBet[]>([]);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [pendingBet, setPendingBet] = useState<{ marketId: string; outcome: string; amount: number } | null>(null);
  const [userTokens, setUserTokens] = useState(mockParticipant.tokenBalance);
  
  const { createSession } = usePaymentContext();
  const { isConnected } = useAccount();
  const currentCreator = mockCreators[0];

  const handleBet = async (marketId: string, outcome: string, amount: number) => {
    if (!isConnected) {
      alert('Please connect your wallet to place bets');
      return;
    }

    setPendingBet({ marketId, outcome, amount });
    setShowPaymentModal(true);
  };

  const processBet = async () => {
    if (!pendingBet) return;

    try {
      await createSession(`$${(pendingBet.amount * 0.001).toFixed(3)}`);
      
      // Create bet record
      const newBet: MarketBet = {
        betId: Date.now().toString(),
        marketId: pendingBet.marketId,
        participantId: mockParticipant.participantId,
        chosenOutcome: pendingBet.outcome,
        betAmount: pendingBet.amount,
        createdAt: new Date().toISOString()
      };

      setUserBets(prev => [...prev, newBet]);
      setUserTokens(prev => prev - pendingBet.amount);

      // Update market pool
      setMarkets(prev => prev.map(market => 
        market.marketId === pendingBet.marketId
          ? { ...market, totalPool: market.totalPool + pendingBet.amount }
          : market
      ));

      setShowPaymentModal(false);
      setPendingBet(null);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  const handleCreateMarket = (marketData: Omit<PredictionMarket, 'marketId' | 'createdAt' | 'totalPool' | 'odds'>) => {
    const newMarket: PredictionMarket = {
      ...marketData,
      marketId: Date.now().toString(),
      createdAt: new Date().toISOString(),
      totalPool: 0,
      odds: marketData.outcomeOptions.map(() => 2.0) // Default odds
    };

    setMarkets(prev => [newMarket, ...prev]);
    setActiveTab('markets');
  };

  const activeMarkets = markets.filter(m => m.status === 'active');
  const userActiveMarkets = markets.filter(m => m.creatorId === currentCreator.creatorId);

  return (
    <div className="min-h-screen bg-bg">
      <Header tokenBalance={userTokens} />
      
      <main className="max-w-[600px] mx-auto px-4 py-6">
        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-surface/50 rounded-lg p-1 mb-6">
          <button
            onClick={() => setActiveTab('markets')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md transition-all ${
              activeTab === 'markets' 
                ? 'bg-accent text-white shadow-lg' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <BarChart3 size={16} />
            <span className="text-sm font-medium">Markets</span>
          </button>
          <button
            onClick={() => setActiveTab('create')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md transition-all ${
              activeTab === 'create' 
                ? 'bg-accent text-white shadow-lg' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Plus size={16} />
            <span className="text-sm font-medium">Create</span>
          </button>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md transition-all ${
              activeTab === 'dashboard' 
                ? 'bg-accent text-white shadow-lg' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Activity size={16} />
            <span className="text-sm font-medium">Dashboard</span>
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'markets' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white mb-4">Active Markets</h2>
              {activeMarkets.length > 0 ? (
                <div className="space-y-4">
                  {activeMarkets.map((market) => (
                    <MarketCard
                      key={market.marketId}
                      market={market}
                      variant="active"
                      onBet={handleBet}
                    />
                  ))}
                </div>
              ) : (
                <div className="glass rounded-lg p-8 text-center">
                  <p className="text-gray-400">No active markets available</p>
                </div>
              )}
            </div>

            <StreamIntegrationFrame
              markets={activeMarkets}
              onBet={handleBet}
            />
          </div>
        )}

        {activeTab === 'create' && (
          <div className="space-y-6">
            <CreatorProfileHeader creator={currentCreator} />
            <CreateMarketForm
              onCreateMarket={handleCreateMarket}
              creatorId={currentCreator.creatorId}
            />
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <CreatorProfileHeader creator={currentCreator} />
            
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">My Markets</h3>
              {userActiveMarkets.length > 0 ? (
                <div className="space-y-4">
                  {userActiveMarkets.map((market) => (
                    <MarketCard
                      key={market.marketId}
                      market={market}
                      variant={market.status}
                    />
                  ))}
                </div>
              ) : (
                <div className="glass rounded-lg p-8 text-center">
                  <p className="text-gray-400">You haven't created any markets yet</p>
                </div>
              )}
            </div>

            <div>
              <h3 className="text-lg font-semibold text-white mb-4">My Bets</h3>
              {userBets.length > 0 ? (
                <div className="space-y-3">
                  {userBets.map((bet) => {
                    const market = markets.find(m => m.marketId === bet.marketId);
                    return (
                      <div key={bet.betId} className="glass rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-white">{market?.title}</p>
                            <p className="text-sm text-gray-400">Bet on: {bet.chosenOutcome}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-accent font-bold">{bet.betAmount} CB</p>
                            <p className="text-xs text-gray-400">
                              {new Date(bet.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="glass rounded-lg p-8 text-center">
                  <p className="text-gray-400">No bets placed yet</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Payment Modal */}
        {showPaymentModal && pendingBet && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="glass rounded-lg p-6 max-w-sm w-full mx-4">
              <h3 className="text-lg font-bold text-white mb-4">Confirm Bet</h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-400">Outcome:</span>
                  <span className="text-white">{pendingBet.outcome}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Amount:</span>
                  <span className="text-accent font-bold">{pendingBet.amount} CB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Payment:</span>
                  <span className="text-white">${(pendingBet.amount * 0.001).toFixed(3)}</span>
                </div>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    setShowPaymentModal(false);
                    setPendingBet(null);
                  }}
                  className="flex-1 py-2 px-4 rounded-md bg-surface border border-white/20 text-white hover:border-white/40 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={processBet}
                  className="flex-1 py-2 px-4 rounded-md bg-gradient-to-r from-accent to-primary text-white hover:shadow-lg transition-all"
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;