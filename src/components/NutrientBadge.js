import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';

export default function NutrientBadge({ label, value, unit, color }) {
  const bg = color ? color + '22' : COLORS.primaryLight + '22';
  const textColor = color || COLORS.primary;

  return (
    <View style={[styles.badge, { backgroundColor: bg, borderColor: textColor + '44' }]}>
      <Text style={[styles.value, { color: textColor }]}>{value}</Text>
      <Text style={[styles.unit, { color: textColor }]}>{unit}</Text>
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    minWidth: 64,
  },
  value: {
    fontSize: 18,
    fontWeight: '700',
  },
  unit: {
    fontSize: 10,
    fontWeight: '500',
    marginTop: -2,
  },
  label: {
    fontSize: 10,
    fontWeight: '500',
    marginTop: 3,
    textAlign: 'center',
  },
});
