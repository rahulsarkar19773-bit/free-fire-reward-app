
export interface UserProfile {
  uid: string;
  username: string;
}

export interface Transaction {
  id: string;
  type: 'EARN' | 'SPEND';
  action: string;
  amount: number;
  date: string;
}

export interface AppState {
  user: UserProfile | null;
  coins: number;
  lastDailyCheckIn: string | null;
  checkInStreak: number;
  spinsLeft: number;
  scratchesLeft: number;
  flipsLeft: number;
  lastFlipTimestamp: number | null;
  lastAdWatchTimestamp: number | null;
  history: Transaction[];
  soundEnabled: boolean;
}

export enum View {
  LOADING = 'LOADING',
  LOGIN = 'LOGIN',
  HOME = 'HOME',
  REDEEM = 'REDEEM',
  PROFILE = 'PROFILE',
  SPIN = 'SPIN',
  SCRATCH = 'SCRATCH',
  FLIP = 'FLIP',
  REFERRAL = 'REFERRAL',
  HISTORY = 'HISTORY',
  QUIZ = 'QUIZ',
  SUPPORT = 'SUPPORT'
}

export interface Task {
  id: string;
  title: string;
  description: string;
  reward: number;
  icon: string;
  gradient: string;
  view?: View;
}
