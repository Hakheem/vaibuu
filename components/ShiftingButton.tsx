import React from 'react';
import { StyleSheet, Pressable, type ViewStyle, type TextStyle, ActivityIndicator } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { ThemedText } from './themed-text';

export type ShiftingButtonProps = {
  /** Text label for the button */
  title: string;
  /** Function to call when button is tapped */
  onPress?: () => void;
  /** Custom background color (defaults to Matatu Pink) */
  backgroundColor?: string;
  /** Text color overrides (defaults to Ink in Light mode, Paper in Dark mode) */
  textColor?: string;
  /** Button height/size style overrides */
  style?: ViewStyle;
  /** Label style overrides */
  textStyle?: TextStyle;
  /** Disables interaction and styling */
  disabled?: boolean;
  /** Shows a loading spinner instead of the text */
  loading?: boolean;
};

export function ShiftingButton({
  title,
  onPress,
  backgroundColor,
  textColor,
  style,
  textStyle,
  disabled = false,
  loading = false,
}: ShiftingButtonProps) {
  const { colors } = useTheme();

  const handlePress = () => {
    if (!disabled && !loading && onPress) {
      onPress();
    }
  };

  const buttonBgColor = backgroundColor || colors.primary;
  const buttonTextColor = textColor || (backgroundColor === colors.primary ? '#14110F' : colors.text);

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: disabled ? `${buttonBgColor}80` : buttonBgColor,
          borderColor: colors.border,
          shadowColor: colors.border,
          // When pressed, translate down-right by 3px and flatten shadow
          transform: pressed && !disabled
            ? [{ translateX: 3 }, { translateY: 3 }]
            : [{ translateX: 0 }, { translateY: 0 }],
          shadowOffset: pressed && !disabled
            ? { width: 0, height: 0 }
            : { width: 3, height: 3 },
          shadowOpacity: 1,
          shadowRadius: 0,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={buttonTextColor} size="small" />
      ) : (
        <ThemedText
          type="heading"
          style={[
            styles.label,
            {
              color: buttonTextColor,
            },
            textStyle,
          ]}
        >
          {title}
        </ThemedText>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    // Elevation for Android to prevent shadow clipping
    elevation: 3,
  },
  label: {
    fontSize: 16,
    // Buttons use Space Grotesk Bold, which is mapped to 'heading'
    textAlign: 'center',
  },
});
