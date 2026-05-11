import React, { useRef } from 'react';
import {
  View, Text, StyleSheet, Animated, Pressable,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SHADOWS } from '../theme/colors';

export default function RecipeCard3D({ recipe, onPress }) {
  const scale = useRef(new Animated.Value(1)).current;
  const rotateY = useRef(new Animated.Value(0)).current;
  const rotateX = useRef(new Animated.Value(0)).current;

  const onPressIn = () => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 0.97, useNativeDriver: true, friction: 6 }),
      Animated.timing(rotateY, { toValue: 1, duration: 180, useNativeDriver: true }),
      Animated.timing(rotateX, { toValue: 1, duration: 180, useNativeDriver: true }),
    ]).start();
  };

  const onPressOut = () => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, friction: 6 }),
      Animated.timing(rotateY, { toValue: 0, duration: 200, useNativeDriver: true }),
      Animated.timing(rotateX, { toValue: 0, duration: 200, useNativeDriver: true }),
    ]).start();
  };

  const rotateYInterp = rotateY.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '-4deg'] });
  const rotateXInterp = rotateX.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '3deg'] });

  return (
    <Pressable onPressIn={onPressIn} onPressOut={onPressOut} onPress={onPress}>
      <Animated.View
        style={[
          styles.cardWrapper,
          {
            transform: [
              { scale },
              { rotateY: rotateYInterp },
              { rotateX: rotateXInterp },
              { perspective: 900 },
            ],
          },
        ]}
      >
        {/* 3D depth shadow layers */}
        <View style={[styles.shadowLayer3, { backgroundColor: recipe.accentColor + '18' }]} />
        <View style={[styles.shadowLayer2, { backgroundColor: recipe.accentColor + '28' }]} />
        <View style={[styles.shadowLayer1, { backgroundColor: recipe.accentColor + '40' }]} />

        {/* Main card */}
        <LinearGradient
          colors={recipe.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.card}
        >
          {/* Gut score badge */}
          <View style={[styles.gutScoreBadge, { backgroundColor: recipe.accentColor }]}>
            <Text style={styles.gutScoreText}>{recipe.gutScore}</Text>
            <Text style={styles.gutScoreLabel}>GUT{'\n'}SCORE</Text>
          </View>

          {/* 3D illustration area */}
          <View style={styles.illustrationArea}>
            <View style={[styles.illustrationBg, { backgroundColor: recipe.accentColor + '18' }]}>
              <View style={[styles.illustrationCircle, { backgroundColor: recipe.accentColor + '28' }]}>
                <Text style={styles.illustrationEmoji}>{recipe.icon}</Text>
              </View>
            </View>
            {/* Floating nutrient chips */}
            <View style={[styles.floatingChip, styles.chipTopLeft, { backgroundColor: COLORS.surface }]}>
              <Text style={[styles.chipText, { color: recipe.accentColor }]}>P {recipe.protein}g</Text>
            </View>
            <View style={[styles.floatingChip, styles.chipBottomRight, { backgroundColor: COLORS.surface }]}>
              <Text style={[styles.chipText, { color: recipe.accentColor }]}>F {recipe.fiber}g</Text>
            </View>
          </View>

          {/* Content */}
          <View style={styles.content}>
            <View style={styles.categoryRow}>
              <View style={[styles.categoryPill, { backgroundColor: recipe.accentColor + '22' }]}>
                <Text style={[styles.categoryText, { color: recipe.accentColor }]}>{recipe.category}</Text>
              </View>
              <Text style={styles.difficultyText}>{recipe.difficulty}</Text>
            </View>

            <Text style={styles.recipeName}>{recipe.name}</Text>
            <Text style={styles.recipeDescription} numberOfLines={2}>{recipe.description}</Text>

            {/* Tags */}
            <View style={styles.tagsRow}>
              {recipe.tags.map(tag => (
                <View key={tag} style={[styles.tag, { backgroundColor: recipe.color + '18' }]}>
                  <Text style={[styles.tagText, { color: recipe.color }]}>{tag}</Text>
                </View>
              ))}
            </View>

            {/* Meta info */}
            <View style={styles.metaRow}>
              <View style={styles.metaItem}>
                <Text style={styles.metaIcon}>⏱</Text>
                <Text style={styles.metaText}>{recipe.prepMin + recipe.cookMin} min</Text>
              </View>
              <View style={styles.metaItem}>
                <Text style={styles.metaIcon}>🔥</Text>
                <Text style={styles.metaText}>{recipe.calories} kcal</Text>
              </View>
              <View style={styles.metaItem}>
                <Text style={styles.metaIcon}>👤</Text>
                <Text style={styles.metaText}>{recipe.servings} serving{recipe.servings > 1 ? 's' : ''}</Text>
              </View>
            </View>
          </View>
        </LinearGradient>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cardWrapper: {
    marginHorizontal: 16,
    marginVertical: 10,
  },
  shadowLayer3: {
    position: 'absolute',
    top: 10,
    left: 10,
    right: -10,
    bottom: -10,
    borderRadius: 22,
  },
  shadowLayer2: {
    position: 'absolute',
    top: 6,
    left: 6,
    right: -6,
    bottom: -6,
    borderRadius: 22,
  },
  shadowLayer1: {
    position: 'absolute',
    top: 3,
    left: 3,
    right: -3,
    bottom: -3,
    borderRadius: 22,
  },
  card: {
    borderRadius: 20,
    overflow: 'hidden',
    ...SHADOWS.card3D,
  },
  gutScoreBadge: {
    position: 'absolute',
    top: 14,
    right: 14,
    zIndex: 10,
    borderRadius: 50,
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gutScoreText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    lineHeight: 18,
  },
  gutScoreLabel: {
    color: '#FFFFFF',
    fontSize: 7,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 8,
  },
  illustrationArea: {
    height: 160,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  illustrationBg: {
    width: 140,
    height: 140,
    borderRadius: 70,
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustrationCircle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustrationEmoji: {
    fontSize: 64,
  },
  floatingChip: {
    position: 'absolute',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    ...SHADOWS.small,
  },
  chipTopLeft: {
    top: 16,
    left: 20,
  },
  chipBottomRight: {
    bottom: 16,
    right: 20,
  },
  chipText: {
    fontSize: 11,
    fontWeight: '700',
  },
  content: {
    padding: 16,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  categoryPill: {
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  difficultyText: {
    fontSize: 11,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
  recipeName: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 6,
    lineHeight: 24,
  },
  recipeDescription: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 19,
    marginBottom: 10,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 12,
  },
  tag: {
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 3,
  },
  tagText: {
    fontSize: 10,
    fontWeight: '600',
  },
  metaRow: {
    flexDirection: 'row',
    gap: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaIcon: {
    fontSize: 12,
  },
  metaText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
});
