import { StyleSheet, Text, TextInput, View } from 'react-native';
import { GlobalStyles } from '../../constants/styles';

const Input = ({ label, textInputConfig, style, invalid }) => {
  let inputSyles = [styles.input];

  if (textInputConfig && textInputConfig.multiline) {
    inputSyles.push(styles.inputMultiline);
  }

  if (invalid) {
    inputSyles.push(styles.invalidInput);
  }

  return (
    <View style={[styles.container, style]}>
      <Text style={[styles.label, invalid && styles.invalidLabel]}>
        {label}
      </Text>
      <TextInput {...textInputConfig} style={inputSyles} />
    </View>
  );
};
export default Input;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 4,
  },

  label: {
    fontFamily: 'BYekan',
    fontSize: 12,
    color: GlobalStyles.colors.primary100,
    marginBottom: 4,
  },

  input: {
    fontFamily: 'BYekan',
    backgroundColor: GlobalStyles.colors.primary100,
    padding: 6,
    borderRadius: 6,
    fontSize: 18,
  },

  inputMultiline: {
    minHeight: 100,
    textAlignVertical: 'top',
  },

  invalidLabel: {
    color: GlobalStyles.colors.error500,
  },

  invalidInput: {
    backgroundColor: GlobalStyles.colors.error50,
  },
});
