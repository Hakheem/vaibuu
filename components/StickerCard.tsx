import React, { useState } from 'react';
import { StyleSheet, View, type ViewProps, ImageBackground } from 'react-native';
import { useTheme } from '@/context/ThemeContext';

export type StickerCardProps = ViewProps & {
  /** Enables the halftone dot background texture */
  halftone?: boolean;
  /** Accent color to apply to the card border or background */
  accentColor?: string;
  /** Manually override the random tilt angle (in degrees) */
  tilt?: number;
  /** Customize card background color */
  backgroundColor?: string;
};

// A clean repeating 8x8 halftone dot pattern in base64
const HALFTONE_DOTS_BASE64 = 
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAH0lEQVQoU2NkYGD4D8S4wDwGKgEWiC7ACmEqQPgPGQAAT2wFC9hYk3gAAAAASUVORK5CYII=';

export function StickerCard({
  children,
  style,
  halftone = false,
  accentColor,
  tilt,
  backgroundColor,
  ...otherProps
}: StickerCardProps) {
  const { colors } = useTheme();

  // Generate a random angle between 3 and 6 degrees, positive or negative
  const [randomTilt] = useState(() => {
    const angle = Math.random() * 3 + 3; // 3 to 6
    const direction = Math.random() > 0.5 ? 1 : -1;
    return angle * direction;
  });

  const angle = tilt !== undefined ? tilt : randomTilt;

  const cardStyle = [
    styles.card,
    {
      borderColor: accentColor || colors.border,
      backgroundColor: backgroundColor || colors.cardBackground,
      transform: [{ rotate: `${angle}deg` }],
      // Thick outline & shadow offset to simulate depth and hand-made feel
      borderWidth: 3,
      shadowColor: colors.border,
      shadowOffset: { width: 4, height: 4 },
      shadowOpacity: 1,
      shadowRadius: 0,
    },
    style,
  ];

  if (halftone) {
    return (
      <View style={cardStyle} {...otherProps}>
        <ImageBackground
          source={{ uri: HALFTONE_DOTS_BASE64 }}
          resizeMode="repeat"
          style={styles.halftoneContainer}
          imageStyle={{ opacity: 0.12 }}
        >
          <View style={styles.content}>{children}</View>
        </ImageBackground>
      </View>
    );
  }

  return (
    <View style={cardStyle} {...otherProps}>
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 4, // Android shadow
  },
  halftoneContainer: {
    width: '100%',
    height: '100%',
  },
  content: {
    padding: 16,
  },
});
