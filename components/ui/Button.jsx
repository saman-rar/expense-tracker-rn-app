import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GlobalStyles } from '../../constants/styles';

const Button = ({ children, onPress, variant, style }) => {
  return (
    <View style={style}>
      <Pressable
        onPress={onPress}
        style={({ pressed }) => pressed && styles.pressed}
      >
        <View style={[styles.button, variant === 'flat' && styles.flat]}>
          <Text
            style={[styles.buttonText, variant === 'flat' && styles.buttonText]}
          >
            {children}
          </Text>
        </View>
      </Pressable>
    </View>
  );
};
export default Button;

const styles = StyleSheet.create({
  button: {
    borderRadius: 4,
    padding: 8,
    backgroundColor: GlobalStyles.colors.primary500,
    overflow: 'hidden',
  },

  flat: {
    backgroundColor: 'transparent',
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontFamily: 'BYekan',
  },

  flatText: {
    color: GlobalStyles.colors.primary200,
  },

  pressed: {
    opacity: 0.75,
    backgroundColor: GlobalStyles.colors.primary100,
    borderRadius: 4,
  },
});
