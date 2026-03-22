import { ref, set } from 'firebase/database';
import { db } from '../firebase';

export function resetMonthlyIncome(userId) {
  const userIncomeRef = ref(db, `income/${userId}/monthly`);
  return set(userIncomeRef, 0);
}
