import { motion } from 'framer-motion';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useBudgetStore } from '@/store/budgetStore';

export const SavingsGoals = () => {
  const { savingsGoals, addToSavingsGoal, balance } = useBudgetStore();

  const handleQuickAdd = (goalId: string, amount: number) => {
    if (balance >= amount) {
      addToSavingsGoal(goalId, amount);
    }
  };

  const getVariant = (color: string): 'primary' | 'accent' | 'success' => {
    if (color === 'accent') return 'accent';
    if (color === 'success') return 'success';
    return 'primary';
  };

  return (
    <Card variant="elevated">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          🎯 Savings Goals
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {savingsGoals.map((goal, index) => {
          const progress = (goal.currentAmount / goal.targetAmount) * 100;
          const isComplete = progress >= 100;

          return (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{goal.icon}</span>
                  <div>
                    <p className="font-bold">{goal.name}</p>
                    <p className="text-sm text-muted-foreground">
                      ${goal.currentAmount.toLocaleString()} / ${goal.targetAmount.toLocaleString()}
                    </p>
                  </div>
                </div>
                {!isComplete && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleQuickAdd(goal.id, 50)}
                    disabled={balance < 50}
                  >
                    <Plus className="w-4 h-4" />
                    $50
                  </Button>
                )}
                {isComplete && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-2xl"
                  >
                    🎉
                  </motion.span>
                )}
              </div>
              <Progress 
                value={progress} 
                variant={getVariant(goal.color)}
                className="h-3"
              />
              {isComplete && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 flex items-center justify-center bg-success/10 rounded-lg"
                >
                  <span className="font-bold text-success">Goal Complete!</span>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </CardContent>
    </Card>
  );
};
