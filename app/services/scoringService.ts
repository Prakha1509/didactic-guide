import { Innings } from '../utils/types';
import { updateInnings } from './firebaseService';
import { MATCH_CONFIG } from '../utils/constants';

export const recordRuns = async (
  inningsId: string,
  innings: Innings,
  runs: number
): Promise<Innings> => {
  try {
    const ballsInOver = innings.ballsInCurrentOver + 1;
    const isOverComplete = ballsInOver === MATCH_CONFIG.BALLS_PER_OVER;
    const oversCompleted = isOverComplete ? innings.oversCompleted + 1 : innings.oversCompleted;
    const ballsInCurrentOver = isOverComplete ? 0 : ballsInOver;

    const updatedInnings = {
      totalRuns: innings.totalRuns + runs,
      oversCompleted,
      ballsInCurrentOver,
    };

    await updateInnings(inningsId, updatedInnings);
    return { ...innings, ...updatedInnings };
  } catch (error) {
    console.error('Error recording runs:', error);
    throw error;
  }
};

export const recordWicket = async (inningsId: string, innings: Innings): Promise<Innings> => {
  try {
    const ballsInOver = innings.ballsInCurrentOver + 1;
    const isOverComplete = ballsInOver === MATCH_CONFIG.BALLS_PER_OVER;
    const oversCompleted = isOverComplete ? innings.oversCompleted + 1 : innings.oversCompleted;
    const ballsInCurrentOver = isOverComplete ? 0 : ballsInOver;

    const updatedInnings = {
      totalWickets: innings.totalWickets + 1,
      oversCompleted,
      ballsInCurrentOver,
    };

    await updateInnings(inningsId, updatedInnings);
    return { ...innings, ...updatedInnings };
  } catch (error) {
    console.error('Error recording wicket:', error);
    throw error;
  }
};

export const recordWide = async (inningsId: string, innings: Innings): Promise<Innings> => {
  try {
    const updatedInnings = {
      totalRuns: innings.totalRuns + 1,
    };
    await updateInnings(inningsId, updatedInnings);
    return { ...innings, ...updatedInnings };
  } catch (error) {
    console.error('Error recording wide:', error);
    throw error;
  }
};

export const isInningsComplete = (innings: Innings): boolean => {
  const allOversCompleted = innings.oversCompleted >= MATCH_CONFIG.OVERS_PER_INNINGS;
  const allWicketsLost = innings.totalWickets >= 10;
  return allOversCompleted || allWicketsLost;
};

export const calculateRequiredRunRate = (
  targetRuns: number,
  oversRemaining: number
): number => {
  if (oversRemaining === 0) return 0;
  return parseFloat((targetRuns / oversRemaining).toFixed(2));
};

export const getCurrentRunRate = (
  totalRuns: number,
  oversCompleted: number,
  ballsInOver: number
): number => {
  const totalBalls = oversCompleted * 6 + ballsInOver;
  if (totalBalls === 0) return 0;
  return parseFloat(((totalRuns / totalBalls) * 6).toFixed(2));
};