import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Circle, Rect, Path, Defs, Pattern, G } from 'react-native-svg';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface BackgroundPatternProps {
  variant?: 'dots' | 'grid' | 'waves' | 'zigzag' | 'crosshatch';
  opacity?: number;
  color?: string;
  isDark?: boolean;
}

export default function BackgroundPattern({ 
  variant = 'dots', 
  opacity = 0.06,
  color = '#0F0F0F',
  isDark = false 
}: BackgroundPatternProps) {
  const patternColor = isDark ? '#FFFFFF' : color;

  const renderPattern = () => {
    switch (variant) {
      case 'dots':
        return (
          <Svg width="100%" height="100%">
            <Defs>
              <Pattern
                id="dotPattern"
                patternUnits="userSpaceOnUse"
                width={20}
                height={20}
                patternTransform="rotate(0)"
              >
                <Circle cx={10} cy={10} r={1.5} fill={patternColor} opacity={opacity} />
              </Pattern>
            </Defs>
            <Rect width="100%" height="100%" fill="url(#dotPattern)" />
          </Svg>
        );

      case 'grid':
        return (
          <Svg width="100%" height="100%">
            <Defs>
              <Pattern
                id="gridPattern"
                patternUnits="userSpaceOnUse"
                width={30}
                height={30}
              >
                <Rect width="30" height="30" fill="none" stroke={patternColor} strokeWidth={0.5} opacity={opacity} />
              </Pattern>
            </Defs>
            <Rect width="100%" height="100%" fill="url(#gridPattern)" />
          </Svg>
        );

      case 'waves':
        return (
          <Svg width="100%" height="100%">
            <Defs>
              <Pattern
                id="wavePattern"
                patternUnits="userSpaceOnUse"
                width={40}
                height={20}
                patternTransform="rotate(0)"
              >
                <Path
                  d="M0 10 Q10 0 20 10 T40 10"
                  stroke={patternColor}
                  strokeWidth={0.8}
                  fill="none"
                  opacity={opacity}
                />
              </Pattern>
            </Defs>
            <Rect width="100%" height="100%" fill="url(#wavePattern)" />
          </Svg>
        );

      case 'zigzag':
        return (
          <Svg width="100%" height="100%">
            <Defs>
              <Pattern
                id="zigzagPattern"
                patternUnits="userSpaceOnUse"
                width={30}
                height={20}
              >
                <Path
                  d="M0 20 L15 0 L30 20"
                  stroke={patternColor}
                  strokeWidth={1}
                  fill="none"
                  opacity={opacity}
                />
              </Pattern>
            </Defs>
            <Rect width="100%" height="100%" fill="url(#zigzagPattern)" />
          </Svg>
        );

      case 'crosshatch':
        return (
          <Svg width="100%" height="100%">
            <Defs>
              <Pattern
                id="crosshatchPattern"
                patternUnits="userSpaceOnUse"
                width={20}
                height={20}
              >
                <Path
                  d="M0 0 L20 20 M20 0 L0 20"
                  stroke={patternColor}
                  strokeWidth={0.8}
                  opacity={opacity}
                />
              </Pattern>
            </Defs>
            <Rect width="100%" height="100%" fill="url(#crosshatchPattern)" />
          </Svg>
        );

      default:
        return null;
    }
  };

  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: 'none' }]}>
      {renderPattern()}
    </View>
  );
}

