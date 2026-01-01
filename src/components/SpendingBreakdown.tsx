import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useBudgetStore } from '@/store/budgetStore';

export const SpendingBreakdown = () => {
  const { transactions } = useBudgetStore();
  
  // Calculate spending by category
  const expenses = transactions.filter(t => t.type === 'expense');
  const totalExpenses = expenses.reduce((sum, t) => sum + t.amount, 0);
  
  const categoryTotals = expenses.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {} as Record<string, number>);

  const sortedCategories = Object.entries(categoryTotals)
    .sort(([, a], [, b]) => (b as number) - (a as number))
    .slice(0, 5);

  const categoryIcons: Record<string, string> = {
    Groceries: '🛒',
    Food: '🍔',
    Transport: '🚗',
    Entertainment: '🎬',
    Shopping: '🛍️',
    Rent: '🏠',
    Other: '📦',
  };

  const categoryColors = [
    'bg-primary',
    'bg-accent',
    'bg-success',
    'bg-warning',
    'bg-secondary',
  ];

  return (
    <Card variant="elevated">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          📊 Spending Breakdown
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
        {sortedCategories.map(([category, amt], index) => {
            const amount = amt as number;
            const percentage = totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0;
            
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span>{categoryIcons[category] || '📦'}</span>
                    <span className="font-semibold">{category}</span>
                  </div>
                  <span className="text-muted-foreground">${amount.toLocaleString()}</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`h-full ${categoryColors[index]} rounded-full`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between font-bold">
            <span>Total Spending</span>
            <span className="text-destructive">${totalExpenses.toLocaleString()}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
