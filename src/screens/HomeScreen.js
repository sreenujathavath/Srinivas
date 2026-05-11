import React, { useEffect, useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Pressable,
  RefreshControl, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect } from '@react-navigation/native';
import { COLORS, SHADOWS } from '../theme/colors';
import { getProfile, getWaterIntake, getMeals, getGutScoreHistory, todayKey, calculateBMI, bmiCategory } from '../utils/storage';

const { width } = Dimensions.get('window');

const GUT_FACTS = [
  'Your gut contains ~38 trillion bacteria — more than the number of human cells in your body.',
  '70% of your immune system lives in your gut. A healthy microbiome is your #1 defence.',
  'The gut produces 95% of the body\'s serotonin — it is your second brain.',
  'Eating 30+ different plant foods per week dramatically increases gut microbial diversity.',
  'Fermented foods consumed daily can increase gut bacteria diversity by up to 19% in 10 weeks.',
  'Chronic stress reduces Lactobacillus populations and disrupts the gut-brain axis within 24 hours.',
  'Artificial sweeteners (sucralose, aspartame) kill beneficial gut bacteria within 12 weeks of daily use.',
  'A diverse gut microbiome protects against obesity, Type 2 diabetes, and depression.',
];

const PILLARS = [
  { icon: '🦠', title: 'Microbiome', desc: 'Feed 38 trillion bacteria with fibre, ferments & polyphenols', color: COLORS.primary },
  { icon: '🛡️', title: 'Gut Lining', desc: 'Heal intestinal permeability with L-Glutamine, zinc & collagen', color: '#1565C0' },
  { icon: '🔥', title: 'Inflammation', desc: 'Reduce systemic inflammation through diet, sleep & movement', color: '#E65100' },
  { icon: '🧠', title: 'Gut-Brain Axis', desc: 'Support the vagus nerve connection via breathwork & fermented foods', color: '#6A1B9A' },
];

export default function HomeScreen({ navigation }) {
  const [profile, setProfile] = useState(null);
  const [waterToday, setWaterToday] = useState(0);
  const [mealsToday, setMealsToday] = useState([]);
  const [gutScore, setGutScore] = useState(0);
  const [fact, setFact] = useState(GUT_FACTS[0]);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(async () => {
    const today = todayKey();
    const [p, w, m, scores] = await Promise.all([
      getProfile(),
      getWaterIntake(today),
      getMeals(today),
      getGutScoreHistory(),
    ]);
    setProfile(p);
    setWaterToday(w);
    setMealsToday(m);
    setGutScore(scores[today] || 0);
    setFact(GUT_FACTS[Math.floor(Math.random() * GUT_FACTS.length)]);
  }, []);

  useFocusEffect(useCallback(() => { loadData(); }, [loadData]));

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  }, [loadData]);

  const bmi = profile ? calculateBMI(profile.weightKg, profile.heightCm) : null;
  const bmiInfo = bmi ? bmiCategory(parseFloat(bmi)) : null;
  const greeting = profile ? `Hi, ${profile.name.split(' ')[0]} 👋` : 'Welcome 👋';
  const scoreColor = gutScore >= 70 ? COLORS.primary : gutScore >= 40 ? COLORS.warning : COLORS.danger;

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />}
      showsVerticalScrollIndicator={false}
    >
      {/* Hero Header */}
      <LinearGradient colors={['#1B4332', '#2D6A4F', '#52B788']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.hero}>
        <View style={styles.heroTop}>
          <View>
            <Text style={styles.greeting}>{greeting}</Text>
            <Text style={styles.appTitle}>Eat Healthy &{'\n'}Stay Healthy</Text>
            <Text style={styles.appSubtitle}>Your complete gut health companion</Text>
          </View>
          {/* Gut Score Circle */}
          <Pressable onPress={() => navigation.navigate('Progress')} style={styles.scoreCircle}>
            <View style={[styles.scoreCircleInner, { borderColor: scoreColor }]}>
              <Text style={[styles.scoreNumber, { color: scoreColor }]}>{gutScore}</Text>
              <Text style={styles.scoreLabel}>GUT{'\n'}SCORE</Text>
            </View>
          </Pressable>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsRow}>
          <StatChip icon="💧" label="Water" value={`${waterToday}/8`} unit="glasses" />
          <StatChip icon="🥗" label="Meals" value={`${mealsToday.length}`} unit="logged" />
          {bmi && <StatChip icon="⚖️" label="BMI" value={bmi} unit={bmiInfo.label} valueColor={bmiInfo.color} />}
        </View>
      </LinearGradient>

      {/* Today's Fact */}
      <View style={styles.factCard}>
        <View style={styles.factHeader}>
          <Text style={styles.factIcon}>🔬</Text>
          <Text style={styles.factTitle}>Today's Gut Science</Text>
        </View>
        <Text style={styles.factText}>{fact}</Text>
      </View>

      {/* Why Gut Health Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Why Gut Health Is Everything</Text>
        <Text style={styles.sectionBody}>
          Your gut is far more than a digestive organ. It is the foundation of your entire health — housing 70% of your immune system,
          producing 95% of your serotonin, and communicating directly with your brain via the vagus nerve.{'\n\n'}
          A damaged or imbalanced gut microbiome has been clinically linked to obesity, depression, autoimmune disease, Type 2 diabetes,
          skin conditions, anxiety, and chronic fatigue. Conversely, a diverse, thriving microbiome is associated with longer life, sharper
          cognition, stronger immunity, and stable mood.{'\n\n'}
          Every meal you eat either feeds disease or fights it.
        </Text>
      </View>

      {/* 4 Pillars */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>The 4 Pillars of Gut Health</Text>
        <View style={styles.pillarsGrid}>
          {PILLARS.map(pillar => (
            <View key={pillar.title} style={[styles.pillarCard, { borderLeftColor: pillar.color }]}>
              <Text style={styles.pillarIcon}>{pillar.icon}</Text>
              <Text style={[styles.pillarTitle, { color: pillar.color }]}>{pillar.title}</Text>
              <Text style={styles.pillarDesc}>{pillar.desc}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Quick Navigation */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Explore</Text>
        <View style={styles.navGrid}>
          <NavCard icon="🍫" label="Protein Bar\nTruth" color="#E63946" onPress={() => navigation.navigate('ProteinBars')} />
          <NavCard icon="🥣" label="Gut\nRecipes" color={COLORS.primary} onPress={() => navigation.navigate('Recipes')} />
          <NavCard icon="📋" label="Diet\nPlans" color="#1565C0" onPress={() => navigation.navigate('DietPlans')} />
          <NavCard icon="🏃" label="Exercise\n& Gut" color="#6A1B9A" onPress={() => navigation.navigate('Exercise')} />
        </View>
      </View>

      <View style={styles.bottomPad} />
    </ScrollView>
  );
}

function StatChip({ icon, label, value, unit, valueColor }) {
  return (
    <View style={styles.statChip}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={[styles.statValue, valueColor ? { color: valueColor } : null]}>{value}</Text>
      <Text style={styles.statUnit}>{unit}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function NavCard({ icon, label, color, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.navCard, { borderColor: color + '44', backgroundColor: color + '10' }, pressed && { opacity: 0.85 }]}
    >
      <Text style={styles.navIcon}>{icon}</Text>
      <Text style={[styles.navLabel, { color }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  hero: {
    paddingTop: 56,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.75)',
    fontWeight: '500',
  },
  appTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFFFFF',
    lineHeight: 33,
    marginTop: 4,
  },
  appSubtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
  },
  scoreCircle: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreCircleInner: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreNumber: {
    fontSize: 20,
    fontWeight: '800',
    lineHeight: 22,
  },
  scoreLabel: {
    fontSize: 8,
    fontWeight: '700',
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 9,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statChip: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 14,
    padding: 10,
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 18,
    marginBottom: 2,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  statUnit: {
    fontSize: 9,
    color: 'rgba(255,255,255,0.7)',
  },
  statLabel: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 1,
  },
  factCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    margin: 16,
    padding: 16,
    ...SHADOWS.medium,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primaryLight,
  },
  factHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  factIcon: {
    fontSize: 18,
  },
  factTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  factText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 21,
    fontStyle: 'italic',
  },
  section: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  sectionBody: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 22,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    ...SHADOWS.small,
  },
  pillarsGrid: {
    gap: 10,
  },
  pillarCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 14,
    borderLeftWidth: 4,
    ...SHADOWS.small,
  },
  pillarIcon: {
    fontSize: 22,
    marginBottom: 4,
  },
  pillarTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 3,
  },
  pillarDesc: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  navGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  navCard: {
    width: (width - 32 - 10) / 2,
    borderRadius: 16,
    borderWidth: 1.5,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 90,
    ...SHADOWS.small,
  },
  navIcon: {
    fontSize: 28,
    marginBottom: 6,
  },
  navLabel: {
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 17,
  },
  bottomPad: {
    height: 24,
  },
});
