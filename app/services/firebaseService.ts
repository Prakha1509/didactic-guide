import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../../config/firebase.config';
import { COLLECTIONS } from '../utils/constants';
import { Match, Innings, Scorecard } from '../utils/types';

export const createMatch = async (matchData: Partial<Match>) => {
  try {
    const matchRef = doc(collection(db, COLLECTIONS.MATCHES));
    const newMatch = {
      ...matchData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };
    await setDoc(matchRef, newMatch);
    return { id: matchRef.id, ...newMatch };
  } catch (error) {
    console.error('Error creating match:', error);
    throw error;
  }
};

export const getMatch = async (matchId: string) => {
  try {
    const matchRef = doc(db, COLLECTIONS.MATCHES, matchId);
    const docSnap = await getDoc(matchRef);
    return docSnap.exists() ? docSnap.data() : null;
  } catch (error) {
    console.error('Error getting match:', error);
    throw error;
  }
};

export const updateMatch = async (matchId: string, data: Partial<Match>) => {
  try {
    const matchRef = doc(db, COLLECTIONS.MATCHES, matchId);
    await updateDoc(matchRef, {
      ...data,
      updatedAt: Timestamp.now(),
    });
  } catch (error) {
    console.error('Error updating match:', error);
    throw error;
  }
};

export const getAllMatches = async () => {
  try {
    const q = query(collection(db, COLLECTIONS.MATCHES), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting all matches:', error);
    throw error;
  }
};

export const createInnings = async (inningsData: Partial<Innings>) => {
  try {
    const inningsRef = doc(collection(db, COLLECTIONS.INNINGS));
    const newInnings = {
      ...inningsData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };
    await setDoc(inningsRef, newInnings);
    return { id: inningsRef.id, ...newInnings };
  } catch (error) {
    console.error('Error creating innings:', error);
    throw error;
  }
};

export const getInningsByMatch = async (matchId: string) => {
  try {
    const q = query(
      collection(db, COLLECTIONS.INNINGS),
      where('matchId', '==', matchId),
      orderBy('inningsNumber', 'asc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting innings by match:', error);
    throw error;
  }
};

export const updateInnings = async (inningsId: string, data: Partial<Innings>) => {
  try {
    const inningsRef = doc(db, COLLECTIONS.INNINGS, inningsId);
    await updateDoc(inningsRef, {
      ...data,
      updatedAt: Timestamp.now(),
    });
  } catch (error) {
    console.error('Error updating innings:', error);
    throw error;
  }
};

export const createScorecard = async (scorecardData: Partial<Scorecard>) => {
  try {
    const scorecardRef = doc(collection(db, COLLECTIONS.SCORECARDS));
    const newScorecard = {
      ...scorecardData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };
    await setDoc(scorecardRef, newScorecard);
    return { id: scorecardRef.id, ...newScorecard };
  } catch (error) {
    console.error('Error creating scorecard:', error);
    throw error;
  }
};

export const getScorecardsByInnings = async (inningsId: string) => {
  try {
    const q = query(
      collection(db, COLLECTIONS.SCORECARDS),
      where('inningsId', '==', inningsId)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting scorecards:', error);
    throw error;
  }
};

export const getOrangeCap = async (limit_: number = 10) => {
  try {
    const q = query(
      collection(db, COLLECTIONS.ORANGE_CAP),
      orderBy('totalRuns', 'desc'),
      limit(limit_)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting orange cap:', error);
    throw error;
  }
};

export const getPurpleCap = async (limit_: number = 10) => {
  try {
    const q = query(
      collection(db, COLLECTIONS.PURPLE_CAP),
      orderBy('totalWickets', 'desc'),
      limit(limit_)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting purple cap:', error);
    throw error;
  }
};