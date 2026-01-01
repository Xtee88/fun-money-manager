import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useBudgetStore } from '@/store/budgetStore';
import { Plus, Minus, X } from 'lucide-react';

const expenseCategories = [
  { name: 'Groceries', icon: '🛒' },
  { name: 'Food', icon: '🍔' },
  { name: 'Transport', icon: '🚗' },
  { name: 'Entertainment', icon: '🎬' },
  { name: 'Shopping', icon: '🛍️' },
  { name: 'Rent', icon: '🏠' },
  { name: 'Other', icon: '📦' },
];

const incomeCategories = [
  { name: 'Salary', icon: '💼' },
  { name: 'Freelance', icon: '💻' },
  { name: 'Gift', icon: '🎁' },
  { name: 'Other', icon: '📦' },
];

interface QuickAddProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QuickAddTransaction = ({ isOpen, onClose }: QuickAddProps) => {
  const { addTransaction } = useBudgetStore();
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const categories = type === 'expense' ? expenseCategories : incomeCategories;

  const handleSubmit = () => {
    if (!amount || !category) return;

    addTransaction({
      type,
      amount: parseFloat(amount),
      category,
      description: description || category,
    });

    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setAmount('');
      setCategory('');
      setDescription('');
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-foreground/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md"
          >
            <Card variant="elevated" className="shadow-large">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle>Add Transaction</CardTitle>
                  <Button variant="ghost" size="icon" onClick={onClose}>
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <AnimatePresence mode="wait">
                  {showSuccess ? (
                    <motion.div
                      key="success"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="flex flex-col items-center justify-center py-8"
                    >
                      <motion.span
                        className="text-6xl mb-4"
                        animate={{ rotate: [0, -10, 10, -10, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        🎉
                      </motion.span>
                      <p className="text-xl font-bold text-success">Added!</p>
                    </motion.div>
                  ) : (
                    <motion.div key="form" className="space-y-4">
                      {/* Type Toggle */}
                      <div className="flex gap-2 p-1 bg-muted rounded-xl">
                        <Button
                          variant={type === 'expense' ? 'accent' : 'ghost'}
                          className="flex-1"
                          onClick={() => setType('expense')}
                        >
                          <Minus className="w-4 h-4 mr-2" />
                          Expense
                        </Button>
                        <Button
                          variant={type === 'income' ? 'success' : 'ghost'}
                          className="flex-1"
                          onClick={() => setType('income')}
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Income
                        </Button>
                      </div>

                      {/* Amount */}
                      <div>
                        <label className="text-sm font-semibold text-muted-foreground">Amount</label>
                        <div className="relative mt-1">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-bold">$</span>
                          <Input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="0.00"
                            className="pl-10 text-2xl font-bold h-14"
                          />
                        </div>
                      </div>

                      {/* Categories */}
                      <div>
                        <label className="text-sm font-semibold text-muted-foreground">Category</label>
                        <div className="grid grid-cols-4 gap-2 mt-2">
                          {categories.map((cat) => (
                            <motion.button
                              key={cat.name}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => setCategory(cat.name)}
                              className={`flex flex-col items-center p-3 rounded-xl transition-all ${
                                category === cat.name
                                  ? 'bg-primary text-primary-foreground shadow-glow'
                                  : 'bg-muted hover:bg-muted/80'
                              }`}
                            >
                              <span className="text-xl mb-1">{cat.icon}</span>
                              <span className="text-xs font-medium">{cat.name}</span>
                            </motion.button>
                          ))}
                        </div>
                      </div>

                      {/* Description */}
                      <div>
                        <label className="text-sm font-semibold text-muted-foreground">Note (optional)</label>
                        <Input
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          placeholder="Add a note..."
                          className="mt-1"
                        />
                      </div>

                      {/* Submit */}
                      <Button
                        onClick={handleSubmit}
                        disabled={!amount || !category}
                        variant={type === 'expense' ? 'accent' : 'success'}
                        size="lg"
                        className="w-full"
                      >
                        {type === 'expense' ? 'Add Expense' : 'Add Income'}
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
