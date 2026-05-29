import { Match, Innings } from '../utils/types';
import { getInningsByMatch } from './firebaseService';

export const calculateMatchResult = async (matchId: string) => {
  try {
    const innings = await getInningsByMatch(matchId);
    
    const teamAInnings = innings.filter((i: any) => i.inningsNumber % 2 === 1);
    const teamBInnings = innings.filter((i: any) => i.inningsNumber % 2 === 0);

    const teamATotalRuns = teamAInnings.reduce((sum: number, i: any) => sum + i.totalRuns, 0);
    const teamBTotalRuns = teamBInnings.reduce((sum: number, i: any) => sum + i.totalRuns, 0);

    if (teamATotalRuns > teamBTotalRuns) {
      return { winner: 'Team A', winType: 'runs', margin: teamATotalRuns - teamBTotalRuns };
    } else if (teamBTotalRuns > teamATotalRuns) {
      return { winner: 'Team B', winType: 'runs', margin: teamBTotalRuns - teamATotalRuns };
    } else {
      return { winner: 'Tie', winType: 'tie', margin: 0 };
    }
  } catch (error) {
    console.error('Error calculating match result:', error);
    throw error;
  }
};

export const getStrikeRate = (runs: number, ballsFaced: number): number => {
  if (ballsFaced === 0) return 0;
  return parseFloat(((runs / ballsFaced) * 100).toFixed(2));
};

export const getEconomyRate = (runsConceded: number, oversBowled: number): number => {
  if (oversBowled === 0) return 0;
  return parseFloat((runsConceded / oversBowled).toFixed(2));
};

export const formatOvers = (oversCompleted: number, ballsInOver: number): string => {
  return `${oversCompleted}.${ballsInOver}`;
};

export const calculateLead = (currentInningsRuns: number, previousInningsRuns: number): number => {
  return currentInningsRuns - previousInningsRuns;
};