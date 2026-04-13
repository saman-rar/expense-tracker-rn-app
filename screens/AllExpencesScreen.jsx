import { useContext } from 'react';
import ExpensesOutput from '../components/expensesOutput/ExpensesOutput';
import { ExpensesContext } from '../store/expenses-context';

const AllExpencesScreen = () => {
  const expensesCtx = useContext(ExpensesContext);

  return (
    <ExpensesOutput
      expenses={expensesCtx.expenses}
      expensePeriod={'همیشه'}
      fallbackText={
        'هنوز هیچ پرداختی ثبت نشده از منوی بالای صفحه میتوانید پرداخت جدید ثبت کنید.'
      }
    />
  );
};
export default AllExpencesScreen;
