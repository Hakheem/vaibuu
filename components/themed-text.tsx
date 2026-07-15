import { StyleSheet, Text, type TextProps } from 'react-native';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Typography } from '@/constants/theme';

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?: 'display' | 'heading' | 'body' | 'mono' | 'link' | 'default';
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = 'default',
  ...rest
}: ThemedTextProps) {
  const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');

  return (
    <Text
      style={[
        { color },
        type === 'display' && styles.display,
        type === 'heading' && styles.heading,
        type === 'body' && styles.body,
        type === 'mono' && styles.mono,
        type === 'link' && styles.link,
        type === 'default' && styles.body,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  display: {
    fontFamily: Typography.display.fontFamily,
    fontSize: 38,
    lineHeight: 40,
    letterSpacing: -0.5,
  },
  heading: {
    fontFamily: Typography.heading.fontFamily,
    fontSize: 20,
    lineHeight: 24,
  },
  body: {
    fontFamily: Typography.body.fontFamily,
    fontSize: 15,
    lineHeight: 22,
  },
  mono: {
    fontFamily: Typography.mono.fontFamily,
    fontSize: 18,
    lineHeight: 24,
  },
  link: {
    fontFamily: Typography.body.fontFamily,
    fontSize: 15,
    lineHeight: 22,
    textDecorationLine: 'underline',
  },
});
