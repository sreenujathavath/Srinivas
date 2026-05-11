import React, { useState } from 'react';
import {
  View, Text, StyleSheet, Pressable, Animated,
} from 'react-native';
import { COLORS, SHADOWS } from '../theme/colors';

const RATING_CONFIG = {
  red: { label: 'Avoid', bg: '#FFEBEE', border: '#E63946', dot: '#E63946', text: '#C62828' },
  yellow: { label: 'Caution', bg: '#FFF8E1', border: '#F4A261', dot: '#F4A261', text: '#E65100' },
  green: { label: 'Better Choice', bg: '#E8F5E9', border: '#52B788', dot: '#52B788', text: '#2D6A4F' },
};

export default function ProteinBarCard({ bar }) {
  const [expanded, setExpanded] = useState(false);
  const rating = RATING_CONFIG[bar.rating];

  const gutScoreColor =
    bar.gutScore >= 70 ? COLORS.primary : bar.gutScore >= 45 ? COLORS.warning : COLORS.danger;

  return (
    <View style={[styles.card, { borderLeftColor: rating.border, borderLeftWidth: 4 }, SHADOWS.medium]}>
      {/* Header row */}
      <Pressable onPress={() => setExpanded(e => !e)} style={styles.header}>
        <View style={styles.iconCircle}>
          <Text style={styles.icon}>{bar.icon}</Text>
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.barName}>{bar.name}</Text>
          <Text style={styles.barFlavor} numberOfLines={1}>{bar.flavor}</Text>
          <Text style={styles.barTagline} numberOfLines={1}>{bar.tagline}</Text>
        </View>
        <View style={styles.headerRight}>
          <View style={[styles.ratingBadge, { backgroundColor: rating.bg, borderColor: rating.border }]}>
            <View style={[styles.ratingDot, { backgroundColor: rating.dot }]} />
            <Text style={[styles.ratingText, { color: rating.text }]}>{rating.label}</Text>
          </View>
          <View style={[styles.gutScorePill, { backgroundColor: gutScoreColor + '18' }]}>
            <Text style={[styles.gutScoreNumber, { color: gutScoreColor }]}>{bar.gutScore}</Text>
            <Text style={[styles.gutScoreLabel, { color: gutScoreColor }]}>/100</Text>
          </View>
          <Text style={styles.chevron}>{expanded ? '▲' : '▼'}</Text>
        </View>
      </Pressable>

      {/* Quick macros strip */}
      <View style={styles.macroStrip}>
        <MacroChip label="Protein" value={`${bar.proteinG}g`} color={COLORS.primary} />
        <MacroChip label="Sugar" value={`${bar.sugarG}g`} color={COLORS.danger} />
        <MacroChip label="Carbs" value={`${bar.totalCarbsG}g`} color={COLORS.warning} />
        <MacroChip label="Calories" value={`${bar.caloriesKcal}`} color={COLORS.textSecondary} />
      </View>

      {/* Expanded detail */}
      {expanded && (
        <View style={styles.expandedContent}>
          {/* Health claim vs truth */}
          <View style={styles.claimBox}>
            <View style={styles.claimRow}>
              <Text style={styles.claimIcon}>📢</Text>
              <View style={styles.claimTextBlock}>
                <Text style={styles.claimLabel}>Their Claim</Text>
                <Text style={styles.claimText}>{bar.healthClaim}</Text>
              </View>
            </View>
            <View style={[styles.claimRow, styles.truthRow]}>
              <Text style={styles.claimIcon}>🔬</Text>
              <View style={styles.claimTextBlock}>
                <Text style={[styles.claimLabel, { color: COLORS.danger }]}>The Truth</Text>
                <Text style={styles.claimText}>{bar.truth}</Text>
              </View>
            </View>
          </View>

          {/* Red flags */}
          <Text style={styles.sectionTitle}>⚠️  Ingredient Concerns</Text>
          {bar.redFlags.map((flag, i) => (
            <View key={i} style={[styles.flagCard, { backgroundColor: RATING_CONFIG[flag.severity === 'high' ? 'red' : 'yellow'].bg }]}>
              <View style={styles.flagHeader}>
                <View style={[styles.flagSeverityDot, {
                  backgroundColor: flag.severity === 'high' ? COLORS.danger : flag.severity === 'medium' ? COLORS.warning : COLORS.primaryLight,
                }]} />
                <Text style={styles.flagName}>{flag.name}</Text>
                <View style={[styles.flagSeverityPill, {
                  backgroundColor: flag.severity === 'high' ? '#FFCDD2' : flag.severity === 'medium' ? '#FFF3E0' : '#D8F3DC',
                }]}>
                  <Text style={[styles.flagSeverityText, {
                    color: flag.severity === 'high' ? COLORS.danger : flag.severity === 'medium' ? COLORS.accentDark : COLORS.primary,
                  }]}>{flag.severity.toUpperCase()}</Text>
                </View>
              </View>
              <Text style={styles.flagDetail}>{flag.detail}</Text>
            </View>
          ))}

          {/* Ingredients list */}
          <Text style={styles.sectionTitle}>📋  Ingredients</Text>
          <View style={styles.ingredientsList}>
            {bar.ingredients.map((ing, i) => (
              <View key={i} style={styles.ingredientItem}>
                <View style={styles.ingredientDot} />
                <Text style={styles.ingredientText}>{ing}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

function MacroChip({ label, value, color }) {
  return (
    <View style={styles.macroChip}>
      <Text style={[styles.macroValue, { color }]}>{value}</Text>
      <Text style={styles.macroLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    padding: 14,
    alignItems: 'center',
    gap: 10,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 26,
  },
  headerInfo: {
    flex: 1,
  },
  barName: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  barFlavor: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 1,
  },
  barTagline: {
    fontSize: 10,
    color: COLORS.textMuted,
    marginTop: 2,
    fontStyle: 'italic',
  },
  headerRight: {
    alignItems: 'flex-end',
    gap: 5,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 3,
    gap: 4,
  },
  ratingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  ratingText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  gutScorePill: {
    flexDirection: 'row',
    alignItems: 'baseline',
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  gutScoreNumber: {
    fontSize: 14,
    fontWeight: '800',
  },
  gutScoreLabel: {
    fontSize: 9,
    fontWeight: '600',
  },
  chevron: {
    fontSize: 10,
    color: COLORS.textMuted,
  },
  macroStrip: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  macroChip: {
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
    marginTop: 1,
  },
  expandedContent: {
    paddingHorizontal: 14,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    paddingTop: 12,
  },
  claimBox: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  claimRow: {
    flexDirection: 'row',
    padding: 12,
    gap: 10,
    backgroundColor: '#F8FAF9',
  },
  truthRow: {
    backgroundColor: '#FFF5F5',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  claimIcon: {
    fontSize: 18,
    marginTop: 1,
  },
  claimTextBlock: {
    flex: 1,
  },
  claimLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 3,
  },
  claimText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 8,
    marginTop: 4,
  },
  flagCard: {
    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
  },
  flagHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 5,
  },
  flagSeverityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  flagName: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  flagSeverityPill: {
    borderRadius: 20,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  flagSeverityText: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  flagDetail: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 17,
  },
  ingredientsList: {
    gap: 5,
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  ingredientDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.primaryLight,
    marginTop: 6,
  },
  ingredientText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    flex: 1,
    lineHeight: 18,
  },
});
