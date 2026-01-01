import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useBudgetStore } from '@/store/budgetStore';
import { Trophy, Lock } from 'lucide-react';

export const Achievements = () => {
  const { achievements } = useBudgetStore();
  const unlockedCount = achievements.filter(a => a.unlockedAt).length;

  return (
    <Card variant="elevated">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-warning" />
          Achievements
          <span className="ml-auto text-sm font-normal text-muted-foreground">
            {unlockedCount}/{achievements.length}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-4 gap-3">
          <AnimatePresence>
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className={`relative flex flex-col items-center justify-center p-3 rounded-xl transition-all ${
                  achievement.unlockedAt
                    ? 'bg-warning/10 shadow-soft'
                    : 'bg-muted opacity-60'
                }`}
              >
                <span className="text-2xl mb-1">
                  {achievement.unlockedAt ? achievement.icon : <Lock className="w-5 h-5 text-muted-foreground" />}
                </span>
                <span className="text-xs text-center font-medium leading-tight">
                  {achievement.name}
                </span>
                {achievement.unlockedAt && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-4 h-4 bg-success rounded-full flex items-center justify-center"
                  >
                    <span className="text-[10px]">✓</span>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
};
