import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  description: string;
  date: string;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  icon: string;
  color: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  requirement: number;
  type: 'streak' | 'savings' | 'transactions';
}

interface BudgetState {
  balance: number;
  transactions: Transaction[];
  savingsGoals: SavingsGoal[];
  achievements: Achievement[];
  streak: number;
  lastActiveDate: string | null;
  totalSaved: number;
  
  addTransaction: (transaction: Omit<Transaction, 'id' | 'date'>) => void;
  addToSavingsGoal: (goalId: string, amount: number) => void;
  createSavingsGoal: (goal: Omit<SavingsGoal, 'id' | 'currentAmount'>) => void;
  updateStreak: () => void;
  unlockAchievement: (achievementId: string) => void;
}

const defaultAchievements: Achievement[] = [
  { id: '1', name: 'First Steps', description: 'Log your first transaction', icon: '🎯', requirement: 1, type: 'transactions' },
  { id: '2', name: 'Budget Beginner', description: 'Log 10 transactions', icon: '📊', requirement: 10, type: 'transactions' },
  { id: '3', name: 'Money Master', description: 'Log 50 transactions', icon: '💰', requirement: 50, type: 'transactions' },
  { id: '4', name: 'Streak Starter', description: 'Keep a 3-day streak', icon: '🔥', requirement: 3, type: 'streak' },
  { id: '5', name: 'Week Warrior', description: 'Keep a 7-day streak', icon: '⚡', requirement: 7, type: 'streak' },
  { id: '6', name: 'Savings Seed', description: 'Save your first $100', icon: '🌱', requirement: 100, type: 'savings' },
  { id: '7', name: 'Savings Sprout', description: 'Save $500 total', icon: '🌿', requirement: 500, type: 'savings' },
  { id: '8', name: 'Money Tree', description: 'Save $1,000 total', icon: '🌳', requirement: 1000, type: 'savings' },
];

const defaultSavingsGoals: SavingsGoal[] = [
  { id: '1', name: 'Emergency Fund', targetAmount: 1000, currentAmount: 350, icon: '🛡️', color: 'primary' },
  { id: '2', name: 'Vacation', targetAmount: 2000, currentAmount: 800, icon: '✈️', color: 'accent' },
  { id: '3', name: 'New Phone', targetAmount: 500, currentAmount: 125, icon: '📱', color: 'success' },
];

const defaultTransactions: Transaction[] = [
  { id: '1', type: 'income', amount: 2500, category: 'Salary', description: 'Monthly salary', date: new Date().toISOString() },
  { id: '2', type: 'expense', amount: 120, category: 'Groceries', description: 'Weekly groceries', date: new Date().toISOString() },
  { id: '3', type: 'expense', amount: 50, category: 'Entertainment', description: 'Netflix & Spotify', date: new Date().toISOString() },
  { id: '4', type: 'expense', amount: 800, category: 'Rent', description: 'Monthly rent', date: new Date().toISOString() },
  { id: '5', type: 'income', amount: 200, category: 'Freelance', description: 'Side project', date: new Date().toISOString() },
];

export const useBudgetStore = create<BudgetState>()(
  persist(
    (set, get) => ({
      balance: 1730,
      transactions: defaultTransactions,
      savingsGoals: defaultSavingsGoals,
      achievements: defaultAchievements,
      streak: 5,
      lastActiveDate: new Date().toISOString().split('T')[0],
      totalSaved: 1275,

      addTransaction: (transaction) => {
        const newTransaction: Transaction = {
          ...transaction,
          id: Date.now().toString(),
          date: new Date().toISOString(),
        };
        
        set((state) => {
          const newBalance = transaction.type === 'income' 
            ? state.balance + transaction.amount 
            : state.balance - transaction.amount;
          
          return {
            transactions: [newTransaction, ...state.transactions],
            balance: newBalance,
          };
        });

        // Check achievements
        const state = get();
        const transactionCount = state.transactions.length + 1;
        state.achievements.forEach((achievement) => {
          if (achievement.type === 'transactions' && !achievement.unlockedAt && transactionCount >= achievement.requirement) {
            get().unlockAchievement(achievement.id);
          }
        });

        get().updateStreak();
      },

      addToSavingsGoal: (goalId, amount) => {
        set((state) => {
          const updatedGoals = state.savingsGoals.map((goal) =>
            goal.id === goalId
              ? { ...goal, currentAmount: Math.min(goal.currentAmount + amount, goal.targetAmount) }
              : goal
          );
          const newTotalSaved = state.totalSaved + amount;
          const newBalance = state.balance - amount;

          // Check savings achievements
          state.achievements.forEach((achievement) => {
            if (achievement.type === 'savings' && !achievement.unlockedAt && newTotalSaved >= achievement.requirement) {
              setTimeout(() => get().unlockAchievement(achievement.id), 100);
            }
          });

          return {
            savingsGoals: updatedGoals,
            totalSaved: newTotalSaved,
            balance: newBalance,
          };
        });
      },

      createSavingsGoal: (goal) => {
        const newGoal: SavingsGoal = {
          ...goal,
          id: Date.now().toString(),
          currentAmount: 0,
        };
        set((state) => ({
          savingsGoals: [...state.savingsGoals, newGoal],
        }));
      },

      updateStreak: () => {
        const today = new Date().toISOString().split('T')[0];
        const state = get();
        
        if (state.lastActiveDate === today) return;

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];

        const newStreak = state.lastActiveDate === yesterdayStr ? state.streak + 1 : 1;

        set({ streak: newStreak, lastActiveDate: today });

        // Check streak achievements
        state.achievements.forEach((achievement) => {
          if (achievement.type === 'streak' && !achievement.unlockedAt && newStreak >= achievement.requirement) {
            get().unlockAchievement(achievement.id);
          }
        });
      },

      unlockAchievement: (achievementId) => {
        set((state) => ({
          achievements: state.achievements.map((a) =>
            a.id === achievementId ? { ...a, unlockedAt: new Date().toISOString() } : a
          ),
        }));
      },
    }),
    {
      name: 'budget-tracker-storage',
    }
  )
);
