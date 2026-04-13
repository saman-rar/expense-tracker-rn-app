import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';

const IconButton = ({ icon, color, size, style, onPress }) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <View style={[styles.container, style]}>
        <Ionicons name={icon} color={color} size={size} />
      </View>
    </Pressable>
  );
};
export default IconButton;

const styles = StyleSheet.create({
  container: {
    borderRadius: 24,
    padding: 6,
    margin: 8,
  },

  pressed: {
    opacity: 0.75,
  },
});
