import { Creator, PredictionMarket, Participant } from '../types';

export const mockCreators: Creator[] = [
  {
    creatorId: '1',
    platformUsername: 'streammaster',
    platformId: 'twitch_123',
    tokenBalance: 1250.5,
    createdAt: '2024-01-15T10:00:00Z'
  },
  {
    creatorId: '2',
    platformUsername: 'gamingqueen',
    platformId: 'youtube_456',
    tokenBalance: 890.25,
    createdAt: '2024-01-10T15:30:00Z'
  }
];

export const mockMarkets: PredictionMarket[] = [
  {
    marketId: '1',
    creatorId: '1',
    title: 'Will reach 1000 viewers this stream?',
    outcomeOptions: ['Yes', 'No'],
    status: 'active',
    openingTime: '2024-01-20T20:00:00Z',
    closingTime: '2024-01-20T23:00:00Z',
    createdAt: '2024-01-20T19:00:00Z',
    totalPool: 500,
    odds: [1.8, 2.2]
  },
  {
    marketId: '2',
    creatorId: '1',
    title: 'Next game win streak?',
    outcomeOptions: ['1-3 wins', '4-6 wins', '7+ wins'],
    status: 'active',
    openingTime: '2024-01-20T21:00:00Z',
    closingTime: '2024-01-21T02:00:00Z',
    createdAt: '2024-01-20T20:30:00Z',
    totalPool: 750,
    odds: [2.1, 3.2, 4.5]
  },
  {
    marketId: '3',
    creatorId: '2',
    title: 'Boss fight completion time?',
    outcomeOptions: ['Under 10 min', '10-20 min', 'Over 20 min'],
    status: 'closed',
    openingTime: '2024-01-19T19:00:00Z',
    closingTime: '2024-01-19T22:00:00Z',
    createdAt: '2024-01-19T18:00:00Z',
    totalPool: 320,
    odds: [3.1, 2.0, 2.8]
  }
];

export const mockParticipant: Participant = {
  participantId: '1',
  farcasterId: 'user123',
  baseWalletAddress: '0x1234567890abcdef1234567890abcdef12345678',
  tokenBalance: 50.75,
  createdAt: '2024-01-15T12:00:00Z'
};