import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Pressable,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SHADOWS } from '../theme/colors';
import { PROTEIN_BARS, GUT_FRIENDLY_BARS } from '../data/proteinBars';
import ProteinBarCard from '../components/ProteinBarCard';

const FILTERS = ['All', 'Avoid', 'Caution'];

export default function ProteinBarScreen() {
  const [filter, setFilter] = useState('All');

  const filtered = PROTEIN_BARS.filter(bar => {
    if (filter === 'All') return true;
    if (filter === 'Avoid') return bar.rating === 'red';
    if (filter === 'Caution') return bar.rating === 'yellow';
    return true;
  });

  const redCount = PROTEIN_BARS.filter(b => b.rating === 'red').length;
  const yellowCount = PROTEIN_BARS.filter(b => b.rating === 'yellow').length;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient colors={['#B71C1C', '#C62828', '#E53935']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.header}>
        <Text style={styles.warningBadge}>⚠️  INGREDIENT TRUTH CHECK</Text>
        <Text style={styles.headerTitle}>Protein Bars:{'\n'}The Hidden Story</Text>
        <Text style={styles.headerSub}>
          Many protein bars market themselves as "gut-friendly" or "natural" while containing
          ingredients that directly harm your gut microbiome. Here is the science.
        </Text>
        <View style={styles.statsRow}>
          <StatBox value={`${redCount}`} label="Avoid" color="#FFCDD2" />
          <StatBox value={`${yellowCount}`} label="Caution" color="#FFE082" />
          <StatBox value={`${PROTEIN_BARS.length}`} label="Analysed" color="rgba(255,255,255,0.9)" />
        </View>
      </LinearGradient>

      {/* How Bars Damage Gut Health */}
      <View style={styles.educationCard}>
        <Text style={styles.educationTitle}>🔬 How Protein Bars Damage Gut Health</Text>
        {[
          { icon: '🍬', title: 'Artificial Sweeteners', text: 'Sucralose and aspartame alter gut microbiome composition — reducing beneficial Lactobacillus and Bifidobacterium populations by up to 40%.' },
          { icon: '🎨', title: 'Artificial Colours', text: 'Petroleum-derived dyes (Red 40, Yellow 5) increase intestinal permeability and trigger low-grade gut inflammation.' },
          { icon: '🧪', title: 'Preservatives', text: 'Sodium benzoate and potassium sorbate inhibit beneficial gut bacteria growth and disrupt the protective mucus layer.' },
          { icon: '🍭', title: 'Hidden Sugars', text: '"Organic" or "natural" sugars still feed harmful gut bacteria. Brown rice syrup, tapioca syrup, and dates in excess cause dysbiosis.' },
          { icon: '🌿', title: 'Carrageenan', text: 'A seaweed extract used as a thickener — multiple studies link it to intestinal ulceration, inflammation, and increased cancer risk in the colon.' },
        ].map(item => (
          <View key={item.title} style={styles.educationItem}>
            <Text style={styles.educationItemIcon}>{item.icon}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.educationItemTitle}>{item.title}</Text>
              <Text style={styles.educationItemText}>{item.text}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterRow}>
        {FILTERS.map(f => (
          <Pressable key={f} onPress={() => setFilter(f)} style={[styles.filterTab, filter === f && styles.filterActive]}>
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>{f}</Text>
          </Pressable>
        ))}
      </View>

      {/* Bar Cards */}
      {filtered.map(bar => <ProteinBarCard key={bar.id} bar={bar} />)}

      {/* Gut-Friendly Alternatives */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>✅ Genuinely Gut-Friendly Alternatives</Text>
        <Text style={styles.sectionSub}>Make your own or choose truly clean options</Text>
        {GUT_FRIENDLY_BARS.map(bar => (
          <View key={bar.id} style={styles.friendlyCard}>
            <View style={styles.friendlyHeader}>
              <Text style={styles.friendlyIcon}>{bar.icon}</Text>
              <Text style={styles.friendlyName}>{bar.name}</Text>
            </View>
            <Text style={styles.friendlyBenefit}>{bar.benefit}</Text>
            <Text style={styles.friendlyIngTitle}>Ingredients:</Text>
            {bar.ingredients.map((ing, i) => (
              <Text key={i} style={styles.friendlyIng}>· {ing}</Text>
            ))}
          </View>
        ))}
      </View>

      {/* Bottom tip */}
      <View style={[styles.tipCard, { margin: 16, marginTop: 0, marginBottom: 24 }]}>
        <Text style={styles.tipTitle}>💡 The Golden Rule</Text>
        <Text style={styles.tipText}>
          If a bar has more than 8 ingredients, contains any ingredient you cannot pronounce,
          or lists any sweetener other than small amounts of raw honey or dates — your gut will be better served
          by an apple and a handful of walnuts.
        </Text>
      </View>
    </ScrollView>
  );
}

function StatBox({ value, label, color }) {
  return (
    <View style={styles.statBox}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: color + 'CC' }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { paddingTop: 56, paddingHorizontal: 20, paddingBottom: 24, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  warningBadge: { fontSize: 11, fontWeight: '700', color: '#FFE082', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 },
  headerTitle: { fontSize: 26, fontWeight: '900', color: '#fff', lineHeight: 32, marginBottom: 10 },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.8)', lineHeight: 20, marginBottom: 16 },
  statsRow: { flexDirection: 'row', gap: 12 },
  statBox: { flex: 1, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 14, padding: 12, alignItems: 'center' },
  statValue: { fontSize: 22, fontWeight: '900' },
  statLabel: { fontSize: 11, fontWeight: '500', marginTop: 2 },
  educationCard: { backgroundColor: COLORS.surface, borderRadius: 18, margin: 16, padding: 16, ...SHADOWS.small, gap: 12 },
  educationTitle: { fontSize: 15, fontWeight: '800', color: COLORS.textPrimary, marginBottom: 4 },
  educationItem: { flexDirection: 'row', gap: 10 },
  educationItemIcon: { fontSize: 20, width: 28, textAlign: 'center' },
  educationItemTitle: { fontSize: 13, fontWeight: '700', color: COLORS.danger, marginBottom: 2 },
  educationItemText: { fontSize: 12, color: COLORS.textSecondary, lineHeight: 17 },
  filterRow: { flexDirection: 'row', marginHorizontal: 16, marginBottom: 8, gap: 8 },
  filterTab: { flex: 1, paddingVertical: 8, borderRadius: 20, backgroundColor: COLORS.surface, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  filterActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  filterText: { fontSize: 13, fontWeight: '600', color: COLORS.textSecondary },
  filterTextActive: { color: '#fff' },
  section: { marginHorizontal: 16, marginVertical: 12 },
  sectionTitle: { fontSize: 17, fontWeight: '800', color: COLORS.textPrimary, marginBottom: 4 },
  sectionSub: { fontSize: 12, color: COLORS.textMuted, marginBottom: 10 },
  friendlyCard: { backgroundColor: COLORS.surface, borderRadius: 16, padding: 14, marginBottom: 10, borderLeftWidth: 4, borderLeftColor: COLORS.primary, ...SHADOWS.small },
  friendlyHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  friendlyIcon: { fontSize: 20 },
  friendlyName: { fontSize: 15, fontWeight: '700', color: COLORS.primary },
  friendlyBenefit: { fontSize: 12, color: COLORS.textSecondary, fontStyle: 'italic', marginBottom: 8, lineHeight: 17 },
  friendlyIngTitle: { fontSize: 11, fontWeight: '700', color: COLORS.textMuted, textTransform: 'uppercase', marginBottom: 4 },
  friendlyIng: { fontSize: 12, color: COLORS.textSecondary, lineHeight: 20 },
  tipCard: { backgroundColor: '#E8F5E9', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: COLORS.primary + '44' },
  tipTitle: { fontSize: 14, fontWeight: '800', color: COLORS.primary, marginBottom: 6 },
  tipText: { fontSize: 13, color: COLORS.textSecondary, lineHeight: 19 },
});
