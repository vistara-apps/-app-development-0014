export interface Creator {
  creatorId: string;
  platformUsername: string;
  platformId: string;
  tokenBalance: number;
  createdAt: string;
}

export interface PredictionMarket {
  marketId: string;
  creatorId: string;
  title: string;
  outcomeOptions: string[];
  status: 'active' | 'closed' | 'pending';
  openingTime: string;
  closingTime: string;
  createdAt: string;
  totalPool: number;
  odds: number[];
}

export interface MarketBet {
  betId: string;
  marketId: string;
  participantId: string;
  chosenOutcome: string;
  betAmount: number;
  payout?: number;
  createdAt: string;
}

export interface Participant {
  participantId: string;
  farcasterId: string;
  baseWalletAddress: string;
  tokenBalance: number;
  createdAt: string;
}