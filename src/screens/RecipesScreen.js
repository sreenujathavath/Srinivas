import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Pressable, Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SHADOWS } from '../theme/colors';
import { RECIPES, CATEGORIES } from '../data/recipes';
import RecipeCard3D from '../components/RecipeCard3D';
import NutrientBadge from '../components/NutrientBadge';

export default function RecipesScreen() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const filtered = activeCategory === 'All' ? RECIPES : RECIPES.filter(r => r.category === activeCategory);

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.background }}>
      <LinearGradient colors={['#1B4332', '#2D6A4F']} style={styles.header}>
        <Text style={styles.headerTitle}>Gut Health Recipes</Text>
        <Text style={styles.headerSub}>Every recipe is clinically designed for your microbiome</Text>
      </LinearGradient>

      {/* Category Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryBar}
      >
        {CATEGORIES.map(cat => (
          <Pressable
            key={cat}
            onPress={() => setActiveCategory(cat)}
            style={[styles.catTab, activeCategory === cat && styles.catTabActive]}
          >
            <Text style={[styles.catText, activeCategory === cat && styles.catTextActive]}>{cat}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Recipe Cards */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{ paddingVertical: 8 }}>
          {filtered.map(recipe => (
            <RecipeCard3D key={recipe.id} recipe={recipe} onPress={() => setSelectedRecipe(recipe)} />
          ))}
        </View>
        <View style={{ height: 24 }} />
      </ScrollView>

      {/* Recipe Detail Modal */}
      <Modal
        visible={!!selectedRecipe}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setSelectedRecipe(null)}
      >
        {selectedRecipe && <RecipeDetail recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />}
      </Modal>
    </View>
  );
}

function RecipeDetail({ recipe, onClose }) {
  const [activeTab, setActiveTab] = useState('ingredients');

  return (
    <ScrollView style={styles.modal} showsVerticalScrollIndicator={false}>
      {/* Modal Hero */}
      <LinearGradient colors={recipe.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.modalHero}>
        <Pressable onPress={onClose} style={styles.closeBtn}>
          <Text style={styles.closeBtnText}>✕</Text>
        </Pressable>
        <View style={styles.modalIllustration}>
          <View style={[styles.modalIllCircle1, { backgroundColor: recipe.accentColor + '20' }]}>
            <View style={[styles.modalIllCircle2, { backgroundColor: recipe.accentColor + '35' }]}>
              <Text style={styles.modalIllEmoji}>{recipe.icon}</Text>
            </View>
          </View>
        </View>
        <View style={[styles.modalGutBadge, { backgroundColor: recipe.accentColor }]}>
          <Text style={styles.modalGutScore}>{recipe.gutScore}</Text>
          <Text style={styles.modalGutLabel}>Gut Score</Text>
        </View>
        <Text style={styles.modalCategory}>{recipe.category.toUpperCase()}</Text>
        <Text style={styles.modalTitle}>{recipe.name}</Text>
        <Text style={styles.modalDescription}>{recipe.description}</Text>
      </LinearGradient>

      {/* Macro Badges */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.badgeRow}>
        <NutrientBadge label="Protein" value={recipe.protein} unit="g" color={COLORS.primary} />
        <NutrientBadge label="Carbs" value={recipe.carbs} unit="g" color={COLORS.warning} />
        <NutrientBadge label="Fat" value={recipe.fat} unit="g" color={COLORS.accent} />
        <NutrientBadge label="Fibre" value={recipe.fiber} unit="g" color={COLORS.primaryLight} />
        <NutrientBadge label="Calories" value={recipe.calories} unit="kcal" color={COLORS.textSecondary} />
        <NutrientBadge label="Prep" value={recipe.prepMin + recipe.cookMin} unit="min" color="#0288D1" />
      </ScrollView>

      {/* Organ Health Values */}
      <View style={styles.organSection}>
        <Text style={styles.organTitle}>Organ & Tissue Health Impact</Text>
        {Object.entries(recipe.organs).map(([organ, val]) => (
          <View key={organ} style={styles.organRow}>
            <Text style={styles.organName}>{organ}</Text>
            <View style={styles.organTrack}>
              <LinearGradient
                colors={[COLORS.primaryLight, COLORS.primary]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.organFill, { width: `${val}%` }]}
              />
            </View>
            <Text style={[styles.organVal, { color: val >= 90 ? COLORS.primary : COLORS.textSecondary }]}>{val}%</Text>
          </View>
        ))}
      </View>

      {/* Tab Selector */}
      <View style={styles.tabs}>
        {['ingredients', 'steps', 'gut benefits'].map(tab => (
          <Pressable
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Tab Content */}
      <View style={styles.tabContent}>
        {activeTab === 'ingredients' && recipe.ingredients.map((ing, i) => (
          <View key={i} style={styles.listItem}>
            <View style={[styles.listDot, { backgroundColor: COLORS.primary }]} />
            <Text style={styles.listText}>{ing}</Text>
          </View>
        ))}

        {activeTab === 'steps' && recipe.steps.map((step, i) => (
          <View key={i} style={styles.stepItem}>
            <View style={[styles.stepNum, { backgroundColor: COLORS.primary }]}>
              <Text style={styles.stepNumText}>{i + 1}</Text>
            </View>
            <Text style={styles.stepText}>{step}</Text>
          </View>
        ))}

        {activeTab === 'gut benefits' && recipe.gutBenefits.map((benefit, i) => (
          <View key={i} style={styles.benefitItem}>
            <Text style={styles.benefitIcon}>✅</Text>
            <Text style={styles.benefitText}>{benefit}</Text>
          </View>
        ))}
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: { paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  headerTitle: { fontSize: 24, fontWeight: '800', color: '#fff', marginBottom: 4 },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.75)' },
  categoryBar: { paddingHorizontal: 16, paddingVertical: 12, gap: 8 },
  catTab: { paddingHorizontal: 16, paddingVertical: 7, borderRadius: 20, backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border },
  catTabActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  catText: { fontSize: 13, fontWeight: '600', color: COLORS.textSecondary },
  catTextActive: { color: '#fff' },
  modal: { flex: 1, backgroundColor: COLORS.background },
  modalHero: { paddingTop: 50, paddingHorizontal: 20, paddingBottom: 24, alignItems: 'center' },
  closeBtn: { position: 'absolute', top: 16, right: 16, width: 34, height: 34, borderRadius: 17, backgroundColor: 'rgba(0,0,0,0.15)', alignItems: 'center', justifyContent: 'center' },
  closeBtnText: { fontSize: 14, color: '#fff', fontWeight: '600' },
  modalIllustration: { marginBottom: 12 },
  modalIllCircle1: { width: 140, height: 140, borderRadius: 70, alignItems: 'center', justifyContent: 'center' },
  modalIllCircle2: { width: 110, height: 110, borderRadius: 55, alignItems: 'center', justifyContent: 'center' },
  modalIllEmoji: { fontSize: 64 },
  modalGutBadge: { borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6, flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 10 },
  modalGutScore: { fontSize: 18, fontWeight: '800', color: '#fff' },
  modalGutLabel: { fontSize: 11, color: 'rgba(255,255,255,0.85)', fontWeight: '600' },
  modalCategory: { fontSize: 11, fontWeight: '700', color: 'rgba(0,0,0,0.4)', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6 },
  modalTitle: { fontSize: 22, fontWeight: '900', color: COLORS.textPrimary, textAlign: 'center', marginBottom: 8, lineHeight: 27 },
  modalDescription: { fontSize: 13, color: COLORS.textSecondary, lineHeight: 20, textAlign: 'center' },
  badgeRow: { paddingHorizontal: 16, paddingVertical: 14, gap: 8 },
  organSection: { backgroundColor: COLORS.surface, borderRadius: 18, marginHorizontal: 16, padding: 16, ...SHADOWS.small, marginBottom: 14 },
  organTitle: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 },
  organRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  organName: { fontSize: 11, color: COLORS.textSecondary, width: 140 },
  organTrack: { flex: 1, height: 7, backgroundColor: COLORS.borderLight, borderRadius: 4, overflow: 'hidden' },
  organFill: { height: '100%', borderRadius: 4 },
  organVal: { fontSize: 12, fontWeight: '700', width: 36, textAlign: 'right' },
  tabs: { flexDirection: 'row', marginHorizontal: 16, marginBottom: 14, backgroundColor: COLORS.surface, borderRadius: 14, padding: 4, ...SHADOWS.small },
  tab: { flex: 1, paddingVertical: 9, borderRadius: 12, alignItems: 'center' },
  tabActive: { backgroundColor: COLORS.primary },
  tabText: { fontSize: 12, fontWeight: '600', color: COLORS.textMuted },
  tabTextActive: { color: '#fff' },
  tabContent: { marginHorizontal: 16, backgroundColor: COLORS.surface, borderRadius: 18, padding: 16, ...SHADOWS.small, gap: 10 },
  listItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  listDot: { width: 6, height: 6, borderRadius: 3, marginTop: 7 },
  listText: { flex: 1, fontSize: 14, color: COLORS.textSecondary, lineHeight: 22 },
  stepItem: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  stepNum: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  stepNumText: { fontSize: 12, fontWeight: '800', color: '#fff' },
  stepText: { flex: 1, fontSize: 14, color: COLORS.textSecondary, lineHeight: 21 },
  benefitItem: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  benefitIcon: { fontSize: 16, marginTop: 1 },
  benefitText: { flex: 1, fontSize: 13, color: COLORS.textSecondary, lineHeight: 20 },
});
