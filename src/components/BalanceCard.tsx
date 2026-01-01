import { motion } from 'framer-motion';
import { Flame, TrendingUp, Wallet } from 'lucide-react';
import { useBudgetStore } from '@/store/budgetStore';

export const BalanceCard = () => {
  const { balance, streak, totalSaved } = useBudgetStore();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="gradient-hero rounded-3xl p-6 text-primary-foreground shadow-glow"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Wallet className="w-5 h-5" />
          <span className="font-semibold opacity-90">Current Balance</span>
        </div>
        <motion.div 
          className="flex items-center gap-1 bg-primary-foreground/20 rounded-full px-3 py-1"
          whileHover={{ scale: 1.05 }}
        >
          <Flame className="w-4 h-4 text-warning" />
          <span className="font-bold">{streak} day streak!</span>
        </motion.div>
      </div>

      <motion.div 
        className="text-5xl font-extrabold mb-6"
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200 }}
      >
        ${balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
      </motion.div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-primary-foreground/20 rounded-xl px-4 py-2">
          <TrendingUp className="w-4 h-4" />
          <div>
            <p className="text-xs opacity-80">Total Saved</p>
            <p className="font-bold">${totalSaved.toLocaleString()}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
