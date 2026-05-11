import React, { useState } from 'react';
import {
  View, Text, StyleSheet, Pressable, ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SHADOWS } from '../theme/colors';

export default function DietPlanCard({ plan, onPress }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.wrapper, pressed && { opacity: 0.93 }]}>
      <LinearGradient colors={plan.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.card}>
        <View style={styles.topRow}>
          <View style={styles.iconCircle}>
            <Text style={styles.icon}>{plan.icon}</Text>
          </View>
          <View style={styles.planInfo}>
            <Text style={styles.planName}>{plan.name}</Text>
            <Text style={styles.planGoal} numberOfLines={2}>{plan.goal}</Text>
          </View>
        </View>

        <View style={styles.metaRow}>
          <MetaPill icon="📅" label={plan.duration} />
          <MetaPill icon="⚡" label={plan.difficulty} />
          <MetaPill icon="🔥" label={`${plan.dailyTargets.calories} kcal/day`} />
        </View>

        {/* Tissue/organ progress bars */}
        <View style={styles.tissueSection}>
          <Text style={styles.tissueTitle}>Body Tissue Values</Text>
          {Object.entries(plan.tissueValues).slice(0, 3).map(([tissue, data]) => (
            <TissueBar key={tissue} tissue={tissue} value={data.value} color={plan.color} />
          ))}
          {Object.keys(plan.tissueValues).length > 3 && (
            <Text style={styles.moreText}>+{Object.keys(plan.tissueValues).length - 3} more tissues →</Text>
          )}
        </View>

        {/* Macro targets */}
        <View style={styles.macroRow}>
          <MacroTarget label="Protein" value={`${plan.dailyTargets.protein}g`} color={plan.color} />
          <MacroTarget label="Carbs" value={`${plan.dailyTargets.carbs}g`} color={COLORS.warning} />
          <MacroTarget label="Fat" value={`${plan.dailyTargets.fat}g`} color={COLORS.accent} />
          <MacroTarget label="Fibre" value={`${plan.dailyTargets.fibre}g`} color={COLORS.primaryLight} />
          <MacroTarget label="Water" value={`${plan.dailyTargets.water}L`} color="#0288D1" />
        </View>
      </LinearGradient>
    </Pressable>
  );
}

function TissueBar({ tissue, value, color }) {
  return (
    <View style={styles.tissueBar}>
      <Text style={styles.tissueName} numberOfLines={1}>{tissue}</Text>
      <View style={styles.barTrack}>
        <View style={[styles.barFill, { width: `${value}%`, backgroundColor: color }]} />
      </View>
      <Text style={[styles.tissueValue, { color }]}>{value}%</Text>
    </View>
  );
}

function MetaPill({ icon, label }) {
  return (
    <View style={styles.metaPill}>
      <Text style={styles.metaPillIcon}>{icon}</Text>
      <Text style={styles.metaPillText}>{label}</Text>
    </View>
  );
}

function MacroTarget({ label, value, color }) {
  return (
    <View style={styles.macroTarget}>
      <Text style={[styles.macroValue, { color }]}>{value}</Text>
      <Text style={styles.macroLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 20,
    ...SHADOWS.large,
  },
  card: {
    borderRadius: 20,
    padding: 18,
    overflow: 'hidden',
  },
  topRow: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.small,
  },
  icon: {
    fontSize: 30,
  },
  planInfo: {
    flex: 1,
  },
  planName: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  planGoal: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 17,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
    flexWrap: 'wrap',
  },
  metaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.75)',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    gap: 4,
  },
  metaPillIcon: {
    fontSize: 11,
  },
  metaPillText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  tissueSection: {
    backgroundColor: 'rgba(255,255,255,0.6)',
    borderRadius: 14,
    padding: 12,
    marginBottom: 14,
    gap: 8,
  },
  tissueTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textPrimary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  tissueBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tissueName: {
    fontSize: 11,
    color: COLORS.textSecondary,
    width: 160,
  },
  barTrack: {
    flex: 1,
    height: 6,
    backgroundColor: 'rgba(0,0,0,0.08)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 3,
  },
  tissueValue: {
    fontSize: 11,
    fontWeight: '700',
    width: 34,
    textAlign: 'right',
  },
  moreText: {
    fontSize: 11,
    color: COLORS.textMuted,
    fontStyle: 'italic',
    textAlign: 'right',
  },
  macroRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 6,
  },
  macroTarget: {
    flex: 1,
    alignItems: 'center',
  },
  macroValue: {
    fontSize: 14,
    fontWeight: '700',
  },
  macroLabel: {
    fontSize: 9,
    color: COLORS.textMuted,
    marginTop: 2,
  },
});
