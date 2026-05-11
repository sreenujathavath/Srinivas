import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Pressable, Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SHADOWS } from '../theme/colors';
import { DIET_PLANS } from '../data/dietPlans';
import DietPlanCard from '../components/DietPlanCard';
import NutrientBadge from '../components/NutrientBadge';

export default function DietPlansScreen() {
  const [selectedPlan, setSelectedPlan] = useState(null);

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.background }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient colors={['#1B2125', '#1B4332', '#2D6A4F']} style={styles.header}>
          <Text style={styles.headerTitle}>Personalised Diet Plans</Text>
          <Text style={styles.headerSub}>
            Each plan maps nutritional requirements to your body tissues and organs —
            not just generic macros.
          </Text>
          <View style={styles.headerNote}>
            <Text style={styles.headerNoteText}>
              🧬 Plans show exact nutritional targets for intestinal tissue, organ function, immune system,
              muscle, and more.
            </Text>
          </View>
        </LinearGradient>

        <View style={styles.intro}>
          <Text style={styles.introTitle}>Why Organ-Based Nutrition?</Text>
          <Text style={styles.introText}>
            Traditional diet plans give you macros. These plans go deeper — mapping every nutrient
            to the specific tissue or organ that needs it. Your gut lining needs L-Glutamine and zinc.
            Your liver needs choline and B vitamins. Your gut bacteria need prebiotic fibre. This is
            precision nutrition for whole-body health.
          </Text>
        </View>

        {DIET_PLANS.map(plan => (
          <DietPlanCard key={plan.id} plan={plan} onPress={() => setSelectedPlan(plan)} />
        ))}

        <View style={{ height: 32 }} />
      </ScrollView>

      <Modal
        visible={!!selectedPlan}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setSelectedPlan(null)}
      >
        {selectedPlan && <PlanDetail plan={selectedPlan} onClose={() => setSelectedPlan(null)} />}
      </Modal>
    </View>
  );
}

function PlanDetail({ plan, onClose }) {
  const [activeWeek, setActiveWeek] = useState(0);

  return (
    <ScrollView style={styles.modal} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={plan.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.modalHero}>
        <Pressable onPress={onClose} style={styles.closeBtn}>
          <Text style={styles.closeBtnText}>✕</Text>
        </Pressable>
        <Text style={styles.modalPlanIcon}>{plan.icon}</Text>
        <Text style={styles.modalPlanName}>{plan.name}</Text>
        <Text style={styles.modalPlanGoal}>{plan.goal}</Text>
        <View style={styles.modalMeta}>
          <MetaBadge icon="📅" text={plan.duration} />
          <MetaBadge icon="⚡" text={plan.difficulty} />
        </View>
      </LinearGradient>

      {/* Daily Macro Targets */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Daily Nutritional Targets</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingHorizontal: 16, paddingVertical: 4 }}>
          <NutrientBadge label="Calories" value={plan.dailyTargets.calories} unit="kcal" color={COLORS.textSecondary} />
          <NutrientBadge label="Protein" value={`${plan.dailyTargets.protein}g`} unit="" color={plan.color} />
          <NutrientBadge label="Carbs" value={`${plan.dailyTargets.carbs}g`} unit="" color={COLORS.warning} />
          <NutrientBadge label="Fat" value={`${plan.dailyTargets.fat}g`} unit="" color={COLORS.accent} />
          <NutrientBadge label="Fibre" value={`${plan.dailyTargets.fibre}g`} unit="" color={COLORS.primaryLight} />
          <NutrientBadge label="Water" value={`${plan.dailyTargets.water}L`} unit="" color="#0288D1" />
        </ScrollView>
      </View>

      {/* Body Tissue & Organ Values */}
      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Body Tissue & Organ Targets</Text>
        <Text style={styles.sectionSub}>Nutrients mapped to specific tissues this plan optimises</Text>
        {Object.entries(plan.tissueValues).map(([tissue, data]) => (
          <View key={tissue} style={styles.tissueCard}>
            <View style={styles.tissueHeader}>
              <View style={styles.tissueNameRow}>
                <View style={[styles.tissueDot, { backgroundColor: plan.color }]} />
                <Text style={styles.tissueName}>{tissue}</Text>
              </View>
              <View style={[styles.tissueScorePill, { backgroundColor: plan.color + '20' }]}>
                <Text style={[styles.tissueScore, { color: plan.color }]}>{data.value}%</Text>
              </View>
            </View>
            <View style={styles.tissueBarTrack}>
              <LinearGradient
                colors={[plan.color + '80', plan.color]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.tissueBarFill, { width: `${data.value}%` }]}
              />
            </View>
            <Text style={styles.tissueDesc}>{data.description}</Text>
            <View style={styles.nutrientChips}>
              {data.nutrients.map(n => (
                <View key={n} style={[styles.nutrientChip, { borderColor: plan.color + '44', backgroundColor: plan.color + '10' }]}>
                  <Text style={[styles.nutrientChipText, { color: plan.color }]}>{n}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}
      </View>

      {/* Weekly Plan */}
      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Week-by-Week Plan</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingBottom: 8 }}>
          {plan.weeklyPlan.map((w, i) => (
            <Pressable
              key={i}
              onPress={() => setActiveWeek(i)}
              style={[styles.weekTab, activeWeek === i && { backgroundColor: plan.color }]}
            >
              <Text style={[styles.weekTabText, activeWeek === i && { color: '#fff' }]}>Week {i + 1}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {plan.weeklyPlan[activeWeek] && (
          <View style={styles.weekDetail}>
            <Text style={styles.weekTitle}>{plan.weeklyPlan[activeWeek].week}</Text>
            <View style={styles.weekFocusBox}>
              <Text style={styles.weekFocusLabel}>Focus</Text>
              <Text style={styles.weekFocusText}>{plan.weeklyPlan[activeWeek].focus}</Text>
            </View>

            <Text style={styles.weekSubtitle}>Sample Meals</Text>
            {plan.weeklyPlan[activeWeek].meals.map((meal, i) => (
              <View key={i} style={styles.mealItem}>
                <View style={[styles.mealDot, { backgroundColor: plan.color }]} />
                <Text style={styles.mealText}>{meal}</Text>
              </View>
            ))}

            <Text style={styles.weekSubtitle}>Supplements</Text>
            {plan.weeklyPlan[activeWeek].supplements.map((sup, i) => (
              <View key={i} style={styles.supItem}>
                <Text style={styles.supIcon}>💊</Text>
                <Text style={styles.supText}>{sup}</Text>
              </View>
            ))}
          </View>
        )}
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

function MetaBadge({ icon, text }) {
  return (
    <View style={styles.metaBadge}>
      <Text style={styles.metaBadgeIcon}>{icon}</Text>
      <Text style={styles.metaBadgeText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingTop: 56, paddingHorizontal: 20, paddingBottom: 24, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  headerTitle: { fontSize: 24, fontWeight: '800', color: '#fff', marginBottom: 6 },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.75)', lineHeight: 19, marginBottom: 12 },
  headerNote: { backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 12, padding: 12 },
  headerNoteText: { fontSize: 12, color: 'rgba(255,255,255,0.9)', lineHeight: 18 },
  intro: { backgroundColor: COLORS.surface, borderRadius: 18, margin: 16, padding: 16, ...SHADOWS.small },
  introTitle: { fontSize: 16, fontWeight: '800', color: COLORS.textPrimary, marginBottom: 8 },
  introText: { fontSize: 13, color: COLORS.textSecondary, lineHeight: 20 },
  modal: { flex: 1, backgroundColor: COLORS.background },
  modalHero: { paddingTop: 50, paddingHorizontal: 20, paddingBottom: 24, alignItems: 'center', borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  closeBtn: { position: 'absolute', top: 16, right: 16, width: 34, height: 34, borderRadius: 17, backgroundColor: 'rgba(0,0,0,0.12)', alignItems: 'center', justifyContent: 'center' },
  closeBtnText: { fontSize: 14, color: COLORS.textPrimary, fontWeight: '600' },
  modalPlanIcon: { fontSize: 52, marginBottom: 10 },
  modalPlanName: { fontSize: 22, fontWeight: '900', color: COLORS.textPrimary, textAlign: 'center', marginBottom: 8 },
  modalPlanGoal: { fontSize: 13, color: COLORS.textSecondary, lineHeight: 19, textAlign: 'center', marginBottom: 14 },
  modalMeta: { flexDirection: 'row', gap: 10 },
  metaBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.8)', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6, gap: 5 },
  metaBadgeIcon: { fontSize: 13 },
  metaBadgeText: { fontSize: 12, fontWeight: '600', color: COLORS.textSecondary },
  section: { marginVertical: 8 },
  sectionCard: { backgroundColor: COLORS.surface, borderRadius: 18, marginHorizontal: 16, marginVertical: 8, padding: 16, ...SHADOWS.small },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: COLORS.textPrimary, marginBottom: 4, paddingHorizontal: 16 },
  sectionSub: { fontSize: 12, color: COLORS.textMuted, marginBottom: 10, paddingHorizontal: 16 },
  tissueCard: { borderRadius: 14, backgroundColor: COLORS.background, padding: 12, marginBottom: 10, gap: 8 },
  tissueHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  tissueNameRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  tissueDot: { width: 8, height: 8, borderRadius: 4 },
  tissueName: { fontSize: 13, fontWeight: '700', color: COLORS.textPrimary, flex: 1 },
  tissueScorePill: { borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4 },
  tissueScore: { fontSize: 13, fontWeight: '800' },
  tissueBarTrack: { height: 6, backgroundColor: COLORS.border, borderRadius: 3, overflow: 'hidden' },
  tissueBarFill: { height: '100%', borderRadius: 3 },
  tissueDesc: { fontSize: 12, color: COLORS.textSecondary, lineHeight: 17 },
  nutrientChips: { flexDirection: 'row', flexWrap: 'wrap', gap: 5 },
  nutrientChip: { borderRadius: 20, borderWidth: 1, paddingHorizontal: 8, paddingVertical: 3 },
  nutrientChipText: { fontSize: 10, fontWeight: '600' },
  weekTab: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: COLORS.background, borderWidth: 1, borderColor: COLORS.border },
  weekTabText: { fontSize: 12, fontWeight: '600', color: COLORS.textSecondary },
  weekDetail: { marginTop: 12, gap: 12 },
  weekTitle: { fontSize: 14, fontWeight: '800', color: COLORS.textPrimary },
  weekFocusBox: { backgroundColor: COLORS.background, borderRadius: 12, padding: 12, borderLeftWidth: 3, borderLeftColor: COLORS.primary },
  weekFocusLabel: { fontSize: 10, fontWeight: '700', color: COLORS.primary, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 3 },
  weekFocusText: { fontSize: 13, color: COLORS.textSecondary, lineHeight: 18 },
  weekSubtitle: { fontSize: 12, fontWeight: '700', color: COLORS.textMuted, textTransform: 'uppercase', letterSpacing: 0.5 },
  mealItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  mealDot: { width: 6, height: 6, borderRadius: 3, marginTop: 7 },
  mealText: { flex: 1, fontSize: 13, color: COLORS.textSecondary, lineHeight: 20 },
  supItem: { flexDirection: 'row', gap: 8, alignItems: 'flex-start' },
  supIcon: { fontSize: 14, marginTop: 1 },
  supText: { flex: 1, fontSize: 13, color: COLORS.textSecondary, lineHeight: 20 },
});
