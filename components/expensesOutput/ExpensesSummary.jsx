import { StyleSheet, Text, View } from 'react-native';
import { GlobalStyles } from '../../constants/styles';
import { amountFormatter } from '../../utils/formatters';

const ExpensesSummary = ({ expenses, period }) => {
  const expensesSum = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0,
  );

  return (
    <View style={styles.container}>
      <Text style={styles.period}>{period}</Text>
      <Text style={styles.sum}>{amountFormatter(expensesSum)} تومان</Text>
    </View>
  );
};

export default ExpensesSummary;

const styles = StyleSheet.create({
  container: {
    padding: 8,
    backgroundColor: GlobalStyles.colors.primary50,
    borderRadius: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  period: {
    fontFamily: 'BYekan',
    fontSize: 14,
    color: GlobalStyles.colors.primary400,
  },

  sum: {
    fontFamily: 'BYekan',
    fontSize: 16,
    color: GlobalStyles.colors.primary500,
  },
});
