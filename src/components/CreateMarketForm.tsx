import React, { useState } from 'react';
import { PredictionMarket } from '../types';
import { BettingButton } from './BettingButton';
import { Plus, X } from 'lucide-react';

interface CreateMarketFormProps {
  onCreateMarket: (market: Omit<PredictionMarket, 'marketId' | 'createdAt' | 'totalPool' | 'odds'>) => void;
  creatorId: string;
}

export const CreateMarketForm: React.FC<CreateMarketFormProps> = ({
  onCreateMarket,
  creatorId
}) => {
  const [title, setTitle] = useState('');
  const [outcomes, setOutcomes] = useState(['', '']);
  const [closingTime, setClosingTime] = useState('');

  const addOutcome = () => {
    if (outcomes.length < 5) {
      setOutcomes([...outcomes, '']);
    }
  };

  const removeOutcome = (index: number) => {
    if (outcomes.length > 2) {
      setOutcomes(outcomes.filter((_, i) => i !== index));
    }
  };

  const updateOutcome = (index: number, value: string) => {
    const newOutcomes = [...outcomes];
    newOutcomes[index] = value;
    setOutcomes(newOutcomes);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title || !closingTime || outcomes.some(o => !o.trim())) {
      return;
    }

    onCreateMarket({
      creatorId,
      title,
      outcomeOptions: outcomes.filter(o => o.trim()),
      status: 'active',
      openingTime: new Date().toISOString(),
      closingTime: new Date(closingTime).toISOString()
    });

    // Reset form
    setTitle('');
    setOutcomes(['', '']);
    setClosingTime('');
  };

  return (
    <div className="glass rounded-lg p-6 shadow-card">
      <h3 className="text-xl font-bold text-white mb-4">Create New Market</h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Market Question
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Will I reach 1000 viewers?"
            className="w-full bg-bg border border-white/20 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:border-accent focus:outline-none"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Outcome Options
          </label>
          <div className="space-y-2">
            {outcomes.map((outcome, index) => (
              <div key={index} className="flex items-center space-x-2">
                <input
                  type="text"
                  value={outcome}
                  onChange={(e) => updateOutcome(index, e.target.value)}
                  placeholder={`Option ${index + 1}`}
                  className="flex-1 bg-bg border border-white/20 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:border-accent focus:outline-none"
                  required
                />
                {outcomes.length > 2 && (
                  <button
                    type="button"
                    onClick={() => removeOutcome(index)}
                    className="p-2 text-red-400 hover:text-red-300"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            ))}
            {outcomes.length < 5 && (
              <button
                type="button"
                onClick={addOutcome}
                className="flex items-center space-x-2 text-accent hover:text-accent/80"
              >
                <Plus size={16} />
                <span>Add Option</span>
              </button>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Closing Time
          </label>
          <input
            type="datetime-local"
            value={closingTime}
            onChange={(e) => setClosingTime(e.target.value)}
            min={new Date().toISOString().slice(0, 16)}
            className="w-full bg-bg border border-white/20 rounded-md px-3 py-2 text-white focus:border-accent focus:outline-none"
            required
          />
        </div>

        <BettingButton
          variant="primary"
          type="submit"
          className="w-full"
        >
          Create Market
        </BettingButton>
      </form>
    </div>
  );
};