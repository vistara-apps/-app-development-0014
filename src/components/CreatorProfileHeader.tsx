import React from 'react';
import { Creator } from '../types';
import { User, Coins, Calendar } from 'lucide-react';

interface CreatorProfileHeaderProps {
  creator: Creator;
  variant?: 'default';
}

export const CreatorProfileHeader: React.FC<CreatorProfileHeaderProps> = ({
  creator,
  variant = 'default'
}) => {
  return (
    <div className="glass rounded-lg p-6 shadow-card mb-6">
      <div className="flex items-center space-x-4">
        <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
          <User size={32} className="text-white" />
        </div>
        
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-white">{creator.platformUsername}</h2>
          <p className="text-gray-400">@{creator.platformId}</p>
          
          <div className="flex items-center space-x-4 mt-2">
            <div className="flex items-center space-x-1 text-sm">
              <Coins size={14} className="text-accent" />
              <span className="text-gray-300">{creator.tokenBalance.toFixed(2)} CB</span>
            </div>
            <div className="flex items-center space-x-1 text-sm">
              <Calendar size={14} className="text-gray-400" />
              <span className="text-gray-400">
                Joined {new Date(creator.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};