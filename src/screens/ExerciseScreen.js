import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Pressable, Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SHADOWS } from '../theme/colors';
import { EXERCISES, EXERCISE_CATEGORIES } from '../data/exercises';

export default function ExerciseScreen() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered = filter === 'All' ? EXERCISES : EXERCISES.filter(e => e.category === filter);

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.background }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient colors={['#1A237E', '#283593', '#3949AB']} style={styles.header}>
          <Text style={styles.headerTitle}>Exercise & Gut Health</Text>
          <Text style={styles.headerSub}>
            Physical movement is one of the most powerful tools for improving your gut microbiome,
            reducing intestinal inflammation, and strengthening the gut-brain axis.
          </Text>
        </LinearGradient>

        {/* Science Overview */}
        <View style={styles.scienceCard}>
          <Text style={styles.scienceTitle}>🔬 The Exercise-Gut Connection</Text>
          <View style={styles.scienceGrid}>
            <ScienceFact icon="🦠" title="Microbiome Diversity" value="+40%" desc="Athletes vs sedentary" color="#2D6A4F" />
            <ScienceFact icon="🛡️" title="Gut Barrier" value="Stronger" desc="With regular movement" color="#1565C0" />
            <ScienceFact icon="🔥" title="Inflammation" value="−35%" desc="Gut inflammation reduced" color="#E65100" />
            <ScienceFact icon="💩" title="Transit Time" value="+22%" desc="Improved with cardio" color="#6A1B9A" />
          </View>
          <Text style={styles.scienceBody}>
            Exercise triggers the release of short-chain fatty acids (SCFAs) in the gut, strengthens
            intestinal barrier integrity, diversifies the microbiome, and stimulates vagal tone — all
            of which are critical for optimal gut health. Even 15 minutes of gentle movement per day
            measurably improves gut transit time and reduces bloating.
          </Text>
        </View>

        {/* Category Filter */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterBar}>
          {EXERCISE_CATEGORIES.map(cat => (
            <Pressable
              key={cat}
              onPress={() => setFilter(cat)}
              style={[styles.filterTab, filter === cat && styles.filterActive]}
            >
              <Text style={[styles.filterText, filter === cat && styles.filterTextActive]}>{cat}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Exercise Cards */}
        {filtered.map(ex => (
          <Pressable
            key={ex.id}
            onPress={() => setSelected(ex)}
            style={({ pressed }) => [styles.exCard, pressed && { opacity: 0.9 }]}
          >
            <View style={[styles.exLeft, { backgroundColor: ex.color + '18' }]}>
              <Text style={styles.exIcon}>{ex.icon}</Text>
              <View style={[styles.intensityBar, { backgroundColor: ex.color + '30' }]}>
                <Text style={[styles.intensityText, { color: ex.color }]}>{ex.intensity}</Text>
              </View>
            </View>
            <View style={styles.exInfo}>
              <View style={styles.exTopRow}>
                <Text style={styles.exName}>{ex.name}</Text>
                <View style={[styles.catPill, { backgroundColor: ex.color + '20' }]}>
                  <Text style={[styles.catPillText, { color: ex.color }]}>{ex.category}</Text>
                </View>
              </View>
              <Text style={styles.exBenefit} numberOfLines={2}>{ex.gutBenefit}</Text>
              <View style={styles.exMeta}>
                <Text style={styles.exMetaText}>⏱ {ex.duration}</Text>
                <Text style={styles.exMetaText}>🔥 {ex.caloriesBurn} kcal</Text>
                <Text style={[styles.exSeeMore, { color: ex.color }]}>See details →</Text>
              </View>
              <View style={styles.organsRow}>
                {ex.organs.map(org => (
                  <View key={org} style={[styles.organChip, { borderColor: ex.color + '40' }]}>
                    <Text style={[styles.organChipText, { color: ex.color }]}>{org}</Text>
                  </View>
                ))}
              </View>
            </View>
          </Pressable>
        ))}

        <View style={{ height: 32 }} />
      </ScrollView>

      {/* Exercise Detail Modal */}
      <Modal
        visible={!!selected}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setSelected(null)}
      >
        {selected && <ExerciseDetail exercise={selected} onClose={() => setSelected(null)} />}
      </Modal>
    </View>
  );
}

function ExerciseDetail({ exercise, onClose }) {
  return (
    <ScrollView style={styles.modal} showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={[exercise.color + 'EE', exercise.color + '99', COLORS.background]}
        style={styles.modalHero}
      >
        <Pressable onPress={onClose} style={styles.closeBtn}>
          <Text style={styles.closeBtnText}>✕</Text>
        </Pressable>
        <Text style={styles.modalIcon}>{exercise.icon}</Text>
        <Text style={styles.modalName}>{exercise.name}</Text>
        <View style={styles.modalMetaRow}>
          <MetaBadge icon="⏱" text={exercise.duration} />
          <MetaBadge icon="⚡" text={exercise.intensity} />
          <MetaBadge icon="🔥" text={`${exercise.caloriesBurn} kcal`} />
        </View>
      </LinearGradient>

      <View style={styles.modalContent}>
        {/* Organs Affected */}
        <View style={styles.modalSection}>
          <Text style={styles.modalSectionTitle}>Organs & Systems Targeted</Text>
          <View style={styles.organsGrid}>
            {exercise.organs.map(org => (
              <View key={org} style={[styles.organCard, { borderColor: exercise.color + '50', backgroundColor: exercise.color + '10' }]}>
                <Text style={[styles.organCardText, { color: exercise.color }]}>{org}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Gut Benefit */}
        <View style={[styles.modalSection, styles.benefitBox]}>
          <Text style={styles.modalSectionTitle}>🌿 Gut Benefit</Text>
          <Text style={styles.benefitBodyText}>{exercise.gutBenefit}</Text>
        </View>

        {/* Science Note */}
        <View style={[styles.modalSection, styles.scienceBox]}>
          <Text style={styles.scienceNoteTitle}>🔬 The Science</Text>
          <Text style={styles.scienceNoteText}>{exercise.scienceNote}</Text>
        </View>

        {/* How To Steps */}
        <View style={styles.modalSection}>
          <Text style={styles.modalSectionTitle}>How To Perform</Text>
          {exercise.steps.map((step, i) => (
            <View key={i} style={styles.stepRow}>
              <View style={[styles.stepCircle, { backgroundColor: exercise.color }]}>
                <Text style={styles.stepCircleText}>{i + 1}</Text>
              </View>
              <Text style={styles.stepBody}>{step}</Text>
            </View>
          ))}
        </View>
      </View>
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

function ScienceFact({ icon, title, value, desc, color }) {
  return (
    <View style={[styles.scienceFact, { borderColor: color + '40', backgroundColor: color + '0D' }]}>
      <Text style={styles.scienceFactIcon}>{icon}</Text>
      <Text style={[styles.scienceFactValue, { color }]}>{value}</Text>
      <Text style={styles.scienceFactTitle}>{title}</Text>
      <Text style={styles.scienceFactDesc}>{desc}</Text>
    </View>
  );
}

function MetaBadge({ icon, text }) {
  return (
    <View style={styles.badge}>
      <Text style={styles.badgeIcon}>{icon}</Text>
      <Text style={styles.badgeText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingTop: 56, paddingHorizontal: 20, paddingBottom: 24, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  headerTitle: { fontSize: 24, fontWeight: '800', color: '#fff', marginBottom: 6 },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.8)', lineHeight: 19 },
  scienceCard: { backgroundColor: COLORS.surface, borderRadius: 18, margin: 16, padding: 16, ...SHADOWS.small, gap: 14 },
  scienceTitle: { fontSize: 15, fontWeight: '800', color: COLORS.textPrimary },
  scienceGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  scienceFact: { width: '47%', borderRadius: 14, borderWidth: 1, padding: 12, alignItems: 'center', gap: 3 },
  scienceFactIcon: { fontSize: 22 },
  scienceFactValue: { fontSize: 18, fontWeight: '900' },
  scienceFactTitle: { fontSize: 11, fontWeight: '700', color: COLORS.textPrimary, textAlign: 'center' },
  scienceFactDesc: { fontSize: 10, color: COLORS.textMuted, textAlign: 'center' },
  scienceBody: { fontSize: 13, color: COLORS.textSecondary, lineHeight: 20 },
  filterBar: { paddingHorizontal: 16, paddingVertical: 10, gap: 8 },
  filterTab: { paddingHorizontal: 16, paddingVertical: 7, borderRadius: 20, backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border },
  filterActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  filterText: { fontSize: 12, fontWeight: '600', color: COLORS.textSecondary },
  filterTextActive: { color: '#fff' },
  exCard: { flexDirection: 'row', backgroundColor: COLORS.surface, borderRadius: 16, marginHorizontal: 16, marginBottom: 10, ...SHADOWS.small, overflow: 'hidden' },
  exLeft: { width: 72, alignItems: 'center', justifyContent: 'center', gap: 6, padding: 12 },
  exIcon: { fontSize: 28 },
  intensityBar: { borderRadius: 20, paddingHorizontal: 4, paddingVertical: 2 },
  intensityText: { fontSize: 8, fontWeight: '700', textAlign: 'center' },
  exInfo: { flex: 1, padding: 12, gap: 5 },
  exTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 6 },
  exName: { flex: 1, fontSize: 15, fontWeight: '700', color: COLORS.textPrimary },
  catPill: { borderRadius: 20, paddingHorizontal: 8, paddingVertical: 3 },
  catPillText: { fontSize: 9, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.3 },
  exBenefit: { fontSize: 12, color: COLORS.textSecondary, lineHeight: 17 },
  exMeta: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  exMetaText: { fontSize: 11, color: COLORS.textMuted },
  exSeeMore: { fontSize: 11, fontWeight: '700', marginLeft: 'auto' },
  organsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  organChip: { borderRadius: 20, borderWidth: 1, paddingHorizontal: 7, paddingVertical: 2 },
  organChipText: { fontSize: 9, fontWeight: '600' },
  modal: { flex: 1, backgroundColor: COLORS.background },
  modalHero: { paddingTop: 56, paddingHorizontal: 20, paddingBottom: 28, alignItems: 'center', gap: 10 },
  closeBtn: { position: 'absolute', top: 16, right: 16, width: 34, height: 34, borderRadius: 17, backgroundColor: 'rgba(0,0,0,0.12)', alignItems: 'center', justifyContent: 'center' },
  closeBtnText: { fontSize: 14, color: COLORS.textPrimary, fontWeight: '600' },
  modalIcon: { fontSize: 60 },
  modalName: { fontSize: 22, fontWeight: '900', color: COLORS.textPrimary, textAlign: 'center' },
  modalMetaRow: { flexDirection: 'row', gap: 8 },
  badge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.85)', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5, gap: 4 },
  badgeIcon: { fontSize: 12 },
  badgeText: { fontSize: 11, fontWeight: '600', color: COLORS.textSecondary },
  modalContent: { padding: 16, gap: 14 },
  modalSection: { backgroundColor: COLORS.surface, borderRadius: 16, padding: 14, ...SHADOWS.small, gap: 10 },
  modalSectionTitle: { fontSize: 14, fontWeight: '800', color: COLORS.textPrimary },
  organsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  organCard: { borderRadius: 10, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 7 },
  organCardText: { fontSize: 12, fontWeight: '600' },
  benefitBox: { borderLeftWidth: 4, borderLeftColor: COLORS.primaryLight },
  benefitBodyText: { fontSize: 13, color: COLORS.textSecondary, lineHeight: 20 },
  scienceBox: { backgroundColor: '#EDE7F6', borderRadius: 16, padding: 14, gap: 8 },
  scienceNoteTitle: { fontSize: 13, fontWeight: '800', color: '#4527A0' },
  scienceNoteText: { fontSize: 13, color: '#5E35B1', lineHeight: 20, fontStyle: 'italic' },
  stepRow: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  stepCircle: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  stepCircleText: { fontSize: 12, fontWeight: '800', color: '#fff' },
  stepBody: { flex: 1, fontSize: 13, color: COLORS.textSecondary, lineHeight: 20 },
});
