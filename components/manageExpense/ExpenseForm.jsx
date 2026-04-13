import { Alert, StyleSheet, Text, View } from 'react-native';
import Input from './Input';
import { useState } from 'react';
import Button from '../ui/Button';
import moment from 'jalali-moment';
import {
  amountFormatter,
  dateFormatter,
  getNormalAmount,
} from '../../utils/formatters';
import { GlobalStyles } from '../../constants/styles';

const ExpenseForm = ({
  title,
  onCalcel,
  onSubmit,
  isEditing,
  defaultValues,
}) => {
  const [inputs, setInputs] = useState({
    amount: {
      value: defaultValues ? defaultValues.amount.toString() : '',
      isValid: true,
    },
    date: {
      value: defaultValues ? dateFormatter(defaultValues.date, '-') : '',
      isValid: true,
    },
    description: {
      value: defaultValues ? defaultValues.description : '',
      isValid: true,
    },
  });

  const inputChangeHandler = (inputIdentifier, enteredValue) => {
    setInputs((currentInputValues) => {
      if (inputIdentifier === 'amount') {
        return {
          ...currentInputValues,
          amount: { value: getNormalAmount(enteredValue), isValid: true },
        };
      }

      return {
        ...currentInputValues,
        [inputIdentifier]: { value: enteredValue, isValid: true },
      };
    });
  };

  const submitHandler = () => {
    const expenseData = {
      amount: parseInt(inputs.amount.value),
      date: new Date(
        moment
          .from(inputs.date.value, 'fa', 'jYYYY-jMM-jDD')
          .locale('en')
          .format('YYYY-MM-DD'),
      ),
      description: inputs.description.value,
    };

    const amountIsValid = !isNaN(expenseData.amount) && expenseData.amount > 0;
    const dateisValid =
      moment(inputs.date.value, 'jYYYY-jMM-jDD', true).isValid() &&
      expenseData.date.toString() !== 'Invalid Date';
    const descriptionIsValid = expenseData.description.trim().length > 0;

    const formIsInvalid = !amountIsValid || !dateisValid || !descriptionIsValid;

    if (formIsInvalid) {
      setInputs((currentInputs) => ({
        amount: { value: currentInputs.amount.value, isValid: amountIsValid },
        date: { value: currentInputs.date.value, isValid: dateisValid },
        description: {
          value: currentInputs.description.value,
          isValid: descriptionIsValid,
        },
      }));
      return;
    }

    onSubmit(expenseData);
  };

  const formIsInvalid =
    !inputs.amount.isValid ||
    !inputs.date.isValid ||
    !inputs.description.isValid;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.inputsRow}>
        <Input
          style={styles.rowInput}
          label={'مقدار'}
          invalid={!inputs.amount.isValid}
          textInputConfig={{
            keyboardType: 'decimal-pad',
            onChangeText: inputChangeHandler.bind(this, 'amount'),
            value: amountFormatter(inputs.amount.value),
          }}
        />
        <Input
          style={styles.rowInput}
          label={'تاریخ'}
          invalid={!inputs.date.isValid}
          textInputConfig={{
            placeholder: 'YYYY-MM-DD',
            maxLength: 10,
            onChangeText: inputChangeHandler.bind(this, 'date'),
            value: inputs.date.value,
          }}
        />
      </View>
      <Input
        label={'توضیحات '}
        invalid={!inputs.description.isValid}
        textInputConfig={{
          multiline: true,
          onChangeText: inputChangeHandler.bind(this, 'description'),
          value: inputs.description.value,
        }}
      />
      {formIsInvalid && (
        <View>
          {!inputs.amount.isValid && (
            <Text style={styles.errorText}>
              مقدار وارد شده برای قیمت صحیح نمیباشد
            </Text>
          )}
          {!inputs.date.isValid && (
            <Text style={styles.errorText}>
              مقدار وارد شده برای تاریخ صحیح نمیباشد
            </Text>
          )}
          {!inputs.description.isValid && (
            <Text style={styles.errorText}>
              مقدار وارد شده برای توضیحات صحیح نمیباشد
            </Text>
          )}
        </View>
      )}
      <View style={styles.actionsContainer}>
        <Button style={styles.actions} onPress={submitHandler}>
          {isEditing ? 'بروزرسانی' : 'افزودن'}
        </Button>
        <Button
          style={[styles.actions, styles.cancelButton]}
          variant={'flat'}
          onPress={onCalcel}
        >
          لفو
        </Button>
      </View>
    </View>
  );
};
export default ExpenseForm;

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },

  title: {
    fontFamily: 'BYekan',
    color: 'white',
    fontSize: 20,
    marginVertical: 24,
    textAlign: 'center',
  },

  inputsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 5,
  },

  rowInput: {
    flex: 1,
  },

  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
  },

  actions: {
    minWidth: 120,
    marginVertical: 24,
  },

  cancelButton: {
    borderWidth: 1,
    borderColor: 'white',
    borderRadius: 4,
  },

  errorText: {
    fontFamily: 'BYekan',
    textAlign: 'center',
    color: GlobalStyles.colors.error500,
    margin: 8,
  },
});
