import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BalanceCard } from '@/components/BalanceCard';
import { SavingsGoals } from '@/components/SavingsGoals';
import { RecentTransactions } from '@/components/RecentTransactions';
import { SpendingBreakdown } from '@/components/SpendingBreakdown';
import { Achievements } from '@/components/Achievements';
import { QuickAddTransaction } from '@/components/QuickAddTransaction';
import { BottomNav } from '@/components/BottomNav';

const Index = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [showAddTransaction, setShowAddTransaction] = useState(false);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-lg border-b border-border px-4 py-3">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-extrabold">CoinQuest 🪙</h1>
            <p className="text-sm text-muted-foreground">Your money adventure</p>
          </div>
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2, repeatDelay: 3 }}
            className="text-3xl"
          >
            🎮
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <BalanceCard />
              <SavingsGoals />
              <RecentTransactions />
            </motion.div>
          )}

          {activeTab === 'savings' && (
            <motion.div
              key="savings"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="text-center py-4">
                <span className="text-5xl mb-2 block animate-float">🐷</span>
                <h2 className="text-2xl font-bold">Your Savings</h2>
                <p className="text-muted-foreground">Watch your money grow!</p>
              </div>
              <SavingsGoals />
            </motion.div>
          )}

          {activeTab === 'stats' && (
            <motion.div
              key="stats"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="text-center py-4">
                <span className="text-5xl mb-2 block">📊</span>
                <h2 className="text-2xl font-bold">Your Stats</h2>
                <p className="text-muted-foreground">See where your money goes</p>
              </div>
              <SpendingBreakdown />
              <RecentTransactions />
            </motion.div>
          )}

          {activeTab === 'achievements' && (
            <motion.div
              key="achievements"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="text-center py-4">
                <span className="text-5xl mb-2 block animate-bounce-slow">🏆</span>
                <h2 className="text-2xl font-bold">Achievements</h2>
                <p className="text-muted-foreground">Collect them all!</p>
              </div>
              <Achievements />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* FAB */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, type: 'spring' }}
        className="fixed bottom-24 right-4 z-50"
      >
        <Button
          variant="fab"
          onClick={() => setShowAddTransaction(true)}
          className="shadow-lg"
        >
          <Plus className="w-6 h-6" />
        </Button>
      </motion.div>

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Add Transaction Modal */}
      <QuickAddTransaction
        isOpen={showAddTransaction}
        onClose={() => setShowAddTransaction(false)}
      />
    </div>
  );
};

export default Index;
