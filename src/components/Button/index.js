import { Text, TouchableOpacity } from "react-native";
import { styles } from "./styles";

export default function Button({
  variant = "primary",
  onPress,
  currency,
  isSelected,
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.button,
        isSelected &&
          (variant === "primary"
            ? styles.button_primary
            : styles.button_secondary),
      ]}
    >
      <Text style={styles.button_text}>{currency?.code}</Text>
    </TouchableOpacity>
  );
}
