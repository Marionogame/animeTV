import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { TV_CONSTANTS } from '../../constants/channels';
import { IFocusable } from '../../types';

interface FocusableCardProps extends IFocusable {
  title: string;
  subtitle?: string;
  onPress: () => void;
  disabled?: boolean;
  style?: ViewStyle;
  children?: React.ReactNode;
}

export const FocusableCard: React.FC<FocusableCardProps> = ({
  title,
  subtitle,
  onPress,
  disabled = false,
  style,
  children,
  onFocus,
  onBlur,
}) => {
  const [focused, setFocused] = useState(false);

  const handleFocus = () => {
    setFocused(true);
    onFocus?.();
  };

  const handleBlur = () => {
    setFocused(false);
    onBlur?.();
  };

  return (
    <TouchableOpacity
      style={[
        styles.card,
        focused && styles.cardFocused,
        disabled && styles.cardDisabled,
        style,
      ]}
      onPress={onPress}
      onFocus={handleFocus}
      onBlur={handleBlur}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <View style={styles.content}>
        <Text style={[styles.title, focused && styles.titleFocused]}>
          {title}
        </Text>
        {subtitle && (
          <Text style={[styles.subtitle, focused && styles.subtitleFocused]}>
            {subtitle}
          </Text>
        )}
        {children}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    padding: 16,
    minHeight: TV_CONSTANTS.CARD_MIN_SIZE,
    borderWidth: TV_CONSTANTS.FOCUS_BORDER_WIDTH,
    borderColor: 'transparent',
    marginHorizontal: 8,
    marginVertical: 8,
  },
  cardFocused: {
    borderColor: TV_CONSTANTS.FOCUS_BORDER_COLOR,
    backgroundColor: '#2a2a2a',
    transform: [{ scale: 1.05 }], // Subtle scale for TV focus feedback
  },
  cardDisabled: {
    opacity: 0.5,
    backgroundColor: '#0a0a0a',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#ffffff',
    fontSize: TV_CONSTANTS.FONT_SIZE_MIN + 2,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 4,
  },
  titleFocused: {
    color: TV_CONSTANTS.FOCUS_BORDER_COLOR,
  },
  subtitle: {
    color: '#cccccc',
    fontSize: TV_CONSTANTS.FONT_SIZE_MIN,
    textAlign: 'center',
    lineHeight: 20,
  },
  subtitleFocused: {
    color: '#ffffff',
  },
}); 