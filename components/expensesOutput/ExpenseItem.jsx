import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GlobalStyles } from '../../constants/styles';
import { amountFormatter, dateFormatter } from '../../utils/formatters';
import { useNavigation } from '@react-navigation/native';

const ExpenseItem = ({ expense }) => {
  const navigation = useNavigation();

  const pressHandler = () => {
    navigation.navigate('ManageExpeense', {
      expenseId: expense.id,
    });
  };

  return (
    <Pressable
      onPress={pressHandler}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <View style={styles.item}>
        <View>
          <Text style={[styles.textBase, styles.description]}>
            {expense.description}
          </Text>
          <Text style={styles.textBase}>{dateFormatter(expense.date)}</Text>
        </View>
        <View style={styles.amountContainer}>
          <Text style={styles.amountText}>
            {amountFormatter(expense.amount)} تومان
          </Text>
        </View>
      </View>
    </Pressable>
  );
};
export default ExpenseItem;

const styles = StyleSheet.create({
  item: {
    padding: 12,
    marginVertical: 8,
    backgroundColor: GlobalStyles.colors.primary500,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderRadius: 6,
    elevation: 3,
    shadowColor: GlobalStyles.colors.gray500,
    shadowRadius: 4,
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.4,
  },

  textBase: {
    color: GlobalStyles.colors.primary50,
    fontFamily: 'BYekan',
  },

  description: {
    fontSize: 16,
    marginBottom: 4,
  },

  amountContainer: {
    paddingHorizontal: 15,
    paddingVertical: 4,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  },

  amountText: {
    color: GlobalStyles.colors.primary500,
  },

  pressed: {
    opacity: 0.75,
  },
});
