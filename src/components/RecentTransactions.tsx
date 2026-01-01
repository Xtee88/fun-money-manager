import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useBudgetStore } from '@/store/budgetStore';
import { TrendingDown, TrendingUp } from 'lucide-react';

const categoryIcons: Record<string, string> = {
  Salary: '💼',
  Freelance: '💻',
  Groceries: '🛒',
  Entertainment: '🎬',
  Rent: '🏠',
  Transport: '🚗',
  Food: '🍔',
  Shopping: '🛍️',
  Other: '📦',
};

export const RecentTransactions = () => {
  const { transactions } = useBudgetStore();
  const recentTransactions = transactions.slice(0, 5);

  return (
    <Card variant="elevated">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          📋 Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {recentTransactions.map((transaction, index) => (
          <motion.div
            key={transaction.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center justify-between p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">
                {categoryIcons[transaction.category] || '📦'}
              </span>
              <div>
                <p className="font-semibold">{transaction.description}</p>
                <p className="text-sm text-muted-foreground">{transaction.category}</p>
              </div>
            </div>
            <div className={`flex items-center gap-1 font-bold ${
              transaction.type === 'income' ? 'text-success' : 'text-destructive'
            }`}>
              {transaction.type === 'income' ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toLocaleString()}
            </div>
          </motion.div>
        ))}
      </CardContent>
    </Card>
  );
};
