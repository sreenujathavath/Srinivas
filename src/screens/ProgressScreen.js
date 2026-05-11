import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Pressable, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect } from '@react-navigation/native';
import { COLORS, SHADOWS } from '../theme/colors';
import {
  getWaterIntake, saveWaterIntake, getMeals, saveMeals,
  getGutScoreHistory, saveGutScore, calculateGutScore, todayKey, getProfile,
} from '../utils/storage';

const MEAL_OPTIONS = [
  { id: 'breakfast', label: 'Breakfast', icon: '🌅' },
  { id: 'lunch', label: 'Lunch', icon: '☀️' },
  { id: 'dinner', label: 'Dinner', icon: '🌙' },
  { id: 'snack1', label: 'Snack 1', icon: '🍎' },
  { id: 'snack2', label: 'Snack 2', icon: '🥜' },
];

const MEAL_QUALITY = [
  { id: 'gut_healing', label: 'Gut-Healing', icon: '🌿', score: 3 },
  { id: 'balanced', label: 'Balanced', icon: '⚖️', score: 2 },
  { id: 'okay', label: 'Average', icon: '😐', score: 1 },
  { id: 'poor', label: 'Processed/Junk', icon: '⚠️', score: 0 },
];

export default function ProgressScreen() {
  const today = todayKey();
  const [water, setWater] = useState(0);
  const [meals, setMeals] = useState([]);
  const [exercised, setExercised] = useState(false);
  const [sleepHours, setSleepHours] = useState(7);
  const [gutScoreHistory, setGutScoreHistory] = useState({});
  const [profile, setProfile] = useState(null);
  const [loggingMeal, setLoggingMeal] = useState(null);

  const loadAll = useCallback(async () => {
    const [w, m, scores, p] = await Promise.all([
      getWaterIntake(today),
      getMeals(today),
      getGutScoreHistory(),
      getProfile(),
    ]);
    setWater(w);
    setMeals(m);
    setGutScoreHistory(scores);
    setProfile(p);
    setSleepHours(p?.sleepHours || 7);
  }, [today]);

  useFocusEffect(useCallback(() => { loadAll(); }, [loadAll]));

  const updateGutScore = async (updatedWater, updatedMeals, updatedExercised, updatedSleep) => {
    const score = calculateGutScore({
      waterGlasses: updatedWater ?? water,
      mealsLogged: (updatedMeals ?? meals).length,
      exercised: updatedExercised ?? exercised,
      sleepHours: updatedSleep ?? sleepHours,
    });
    await saveGutScore(today, score);
    setGutScoreHistory(prev => ({ ...prev, [today]: score }));
    return score;
  };

  const handleWaterChange = async (delta) => {
    const next = Math.max(0, Math.min(16, water + delta));
    setWater(next);
    await saveWaterIntake(today, next);
    await updateGutScore(next, null, null, null);
  };

  const handleLogMeal = async (mealId, qualityId) => {
    const quality = MEAL_QUALITY.find(q => q.id === qualityId);
    const newMeal = { id: mealId, quality: qualityId, qualityScore: quality.score, loggedAt: new Date().toISOString() };
    const updated = [...meals.filter(m => m.id !== mealId), newMeal];
    setMeals(updated);
    setLoggingMeal(null);
    await saveMeals(today, updated);
    await updateGutScore(null, updated, null, null);
  };

  const toggleExercise = async () => {
    const next = !exercised;
    setExercised(next);
    await updateGutScore(null, null, next, null);
  };

  const todayScore = gutScoreHistory[today] || 0;
  const scoreColor = todayScore >= 70 ? COLORS.primary : todayScore >= 40 ? COLORS.warning : COLORS.danger;

  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = d.toISOString().split('T')[0];
    return { key, score: gutScoreHistory[key] || 0, label: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'][d.getDay()] };
  });

  const avgScore = last7.length ? Math.round(last7.reduce((a, b) => a + b.score, 0) / last7.length) : 0;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={['#1B4332', '#2D6A4F']} style={styles.header}>
        <Text style={styles.headerTitle}>Daily Progress</Text>
        <Text style={styles.headerSub}>Track your gut health today</Text>
        <View style={styles.bigScoreRow}>
          <View style={[styles.bigScoreCircle, { borderColor: scoreColor }]}>
            <Text style={[styles.bigScoreNumber, { color: scoreColor }]}>{todayScore}</Text>
            <Text style={styles.bigScoreLabel}>Today's Gut Score</Text>
          </View>
          <View style={styles.scoreBreakdown}>
            <BreakdownItem label="7-Day Avg" value={avgScore} color={COLORS.primaryLight} />
            <BreakdownItem label="Water" value={`${water}/8`} color="#29B6F6" />
            <BreakdownItem label="Meals" value={`${meals.length}/5`} color={COLORS.accent} />
            <BreakdownItem label="Exercise" value={exercised ? 'Done ✓' : 'Not yet'} color={exercised ? COLORS.primary : COLORS.textMuted} />
          </View>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {/* 7-Day Chart */}
        <SectionCard title="7-Day Gut Score" icon="📈">
          <View style={styles.chartRow}>
            {last7.map(day => (
              <View key={day.key} style={styles.chartBar}>
                <Text style={styles.chartScore}>{day.score}</Text>
                <View style={styles.chartTrack}>
                  <View style={[styles.chartFill, {
                    height: `${Math.max(day.score, 4)}%`,
                    backgroundColor: day.key === today ? COLORS.primary : COLORS.primaryLight + '88',
                  }]} />
                </View>
                <Text style={[styles.chartLabel, day.key === today && { color: COLORS.primary, fontWeight: '700' }]}>{day.label}</Text>
              </View>
            ))}
          </View>
        </SectionCard>

        {/* Water Tracker */}
        <SectionCard title="Water Intake" icon="💧">
          <View style={styles.waterRow}>
            <Pressable onPress={() => handleWaterChange(-1)} style={styles.waterBtn}>
              <Text style={styles.waterBtnText}>−</Text>
            </Pressable>
            <View style={styles.waterCenter}>
              <Text style={styles.waterNumber}>{water}</Text>
              <Text style={styles.waterUnit}>of 8 glasses</Text>
              <View style={styles.glassRow}>
                {Array.from({ length: 8 }, (_, i) => (
                  <Pressable key={i} onPress={() => { const next = i + 1; setWater(next); saveWaterIntake(today, next); updateGutScore(next, null, null, null); }}>
                    <Text style={{ fontSize: 20, opacity: i < water ? 1 : 0.2 }}>💧</Text>
                  </Pressable>
                ))}
              </View>
              <Text style={styles.waterGoalText}>
                {water >= 8 ? '🎉 Daily goal reached!' : `${8 - water} glasses to go`}
              </Text>
            </View>
            <Pressable onPress={() => handleWaterChange(1)} style={styles.waterBtn}>
              <Text style={styles.waterBtnText}>+</Text>
            </Pressable>
          </View>
        </SectionCard>

        {/* Meal Tracker */}
        <SectionCard title="Meals Today" icon="🥗">
          {MEAL_OPTIONS.map(meal => {
            const logged = meals.find(m => m.id === meal.id);
            const quality = logged ? MEAL_QUALITY.find(q => q.id === logged.quality) : null;
            return (
              <Pressable
                key={meal.id}
                onPress={() => setLoggingMeal(meal.id)}
                style={[styles.mealRow, logged && styles.mealLogged]}
              >
                <Text style={styles.mealIcon}>{meal.icon}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.mealLabel}>{meal.label}</Text>
                  {logged && <Text style={styles.mealQuality}>{quality?.icon} {quality?.label}</Text>}
                </View>
                {logged
                  ? <View style={[styles.mealCheck, { backgroundColor: COLORS.primary + '20' }]}><Text style={{ color: COLORS.primary, fontWeight: '700' }}>✓ Logged</Text></View>
                  : <View style={styles.mealTap}><Text style={styles.mealTapText}>Tap to log</Text></View>
                }
              </Pressable>
            );
          })}

          {/* Quality selector modal inline */}
          {loggingMeal && (
            <View style={styles.qualityPicker}>
              <Text style={styles.qualityTitle}>How gut-healthy was this meal?</Text>
              {MEAL_QUALITY.map(q => (
                <Pressable key={q.id} onPress={() => handleLogMeal(loggingMeal, q.id)} style={styles.qualityOption}>
                  <Text style={styles.qualityIcon}>{q.icon}</Text>
                  <Text style={styles.qualityLabel}>{q.label}</Text>
                  <View style={[styles.qualityDots, { gap: 3, flexDirection: 'row' }]}>
                    {Array.from({ length: 3 }, (_, i) => (
                      <View key={i} style={[styles.qualityDot, { backgroundColor: i < q.score ? COLORS.primary : COLORS.border }]} />
                    ))}
                  </View>
                </Pressable>
              ))}
              <Pressable onPress={() => setLoggingMeal(null)} style={styles.cancelBtn}>
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>
            </View>
          )}
        </SectionCard>

        {/* Exercise Log */}
        <SectionCard title="Exercise Today" icon="🏃">
          <Pressable onPress={toggleExercise} style={[styles.exerciseToggle, exercised && styles.exerciseDone]}>
            <Text style={styles.exerciseIcon}>{exercised ? '✅' : '⭕'}</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.exerciseLabel, exercised && { color: COLORS.primary }]}>
                {exercised ? 'Exercise completed today!' : 'Mark exercise as done'}
              </Text>
              <Text style={styles.exerciseSub}>
                {exercised ? '+25 points to your gut score' : 'Exercise improves gut microbiome diversity'}
              </Text>
            </View>
          </Pressable>
        </SectionCard>

        <View style={{ height: 32 }} />
      </View>
    </ScrollView>
  );
}

function SectionCard({ title, icon, children }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardIcon}>{icon}</Text>
        <Text style={styles.cardTitle}>{title}</Text>
      </View>
      <View style={styles.cardBody}>{children}</View>
    </View>
  );
}

function BreakdownItem({ label, value, color }) {
  return (
    <View style={styles.breakdownItem}>
      <Text style={[styles.breakdownValue, { color }]}>{value}</Text>
      <Text style={styles.breakdownLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { paddingTop: 56, paddingHorizontal: 20, paddingBottom: 24, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  headerTitle: { fontSize: 24, fontWeight: '800', color: '#fff' },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 16 },
  bigScoreRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  bigScoreCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(255,255,255,0.9)', borderWidth: 3, alignItems: 'center', justifyContent: 'center' },
  bigScoreNumber: { fontSize: 32, fontWeight: '900', lineHeight: 36 },
  bigScoreLabel: { fontSize: 9, color: COLORS.textMuted, textAlign: 'center', fontWeight: '600' },
  scoreBreakdown: { flex: 1, gap: 8 },
  breakdownItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  breakdownValue: { fontSize: 14, fontWeight: '700' },
  breakdownLabel: { fontSize: 11, color: 'rgba(255,255,255,0.6)' },
  content: { padding: 16, gap: 14 },
  card: { backgroundColor: COLORS.surface, borderRadius: 18, ...SHADOWS.small, overflow: 'hidden' },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 14, borderBottomWidth: 1, borderBottomColor: COLORS.borderLight, backgroundColor: COLORS.surfaceAlt },
  cardIcon: { fontSize: 18 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary },
  cardBody: { padding: 14, gap: 10 },
  chartRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 120 },
  chartBar: { flex: 1, alignItems: 'center', gap: 4 },
  chartScore: { fontSize: 9, color: COLORS.textMuted, fontWeight: '600' },
  chartTrack: { flex: 1, width: 28, backgroundColor: COLORS.borderLight, borderRadius: 6, overflow: 'hidden', justifyContent: 'flex-end' },
  chartFill: { width: '100%', borderRadius: 6 },
  chartLabel: { fontSize: 10, color: COLORS.textMuted },
  waterRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  waterBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  waterBtnText: { fontSize: 24, color: '#fff', fontWeight: '300', lineHeight: 28 },
  waterCenter: { flex: 1, alignItems: 'center', gap: 6 },
  waterNumber: { fontSize: 42, fontWeight: '900', color: '#29B6F6' },
  waterUnit: { fontSize: 12, color: COLORS.textMuted },
  glassRow: { flexDirection: 'row', gap: 4, flexWrap: 'wrap', justifyContent: 'center' },
  waterGoalText: { fontSize: 12, color: COLORS.textSecondary, fontWeight: '500' },
  mealRow: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border },
  mealLogged: { borderColor: COLORS.primaryLight, backgroundColor: COLORS.successLight },
  mealIcon: { fontSize: 22 },
  mealLabel: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  mealQuality: { fontSize: 11, color: COLORS.textSecondary, marginTop: 2 },
  mealCheck: { borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4 },
  mealTap: { borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4, backgroundColor: COLORS.background },
  mealTapText: { fontSize: 11, color: COLORS.textMuted },
  qualityPicker: { backgroundColor: COLORS.background, borderRadius: 14, padding: 14, gap: 8, borderWidth: 1, borderColor: COLORS.border },
  qualityTitle: { fontSize: 13, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 4 },
  qualityOption: { flexDirection: 'row', alignItems: 'center', padding: 10, borderRadius: 10, backgroundColor: COLORS.surface, gap: 10, borderWidth: 1, borderColor: COLORS.borderLight },
  qualityIcon: { fontSize: 20 },
  qualityLabel: { flex: 1, fontSize: 14, color: COLORS.textPrimary, fontWeight: '500' },
  qualityDot: { width: 8, height: 8, borderRadius: 4 },
  cancelBtn: { alignItems: 'center', paddingVertical: 8 },
  cancelText: { fontSize: 13, color: COLORS.textMuted },
  exerciseToggle: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 14, borderWidth: 2, borderColor: COLORS.border, gap: 12 },
  exerciseDone: { borderColor: COLORS.primary, backgroundColor: COLORS.successLight },
  exerciseIcon: { fontSize: 28 },
  exerciseLabel: { fontSize: 15, fontWeight: '600', color: COLORS.textPrimary },
  exerciseSub: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
});
