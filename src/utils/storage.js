import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  PROFILE: 'gut_profile',
  PROGRESS: 'gut_progress',
  WATER: 'gut_water',
  MEALS: 'gut_meals',
  GUT_SCORE: 'gut_score',
};

export async function saveProfile(profile) {
  await AsyncStorage.setItem(KEYS.PROFILE, JSON.stringify(profile));
}

export async function getProfile() {
  const raw = await AsyncStorage.getItem(KEYS.PROFILE);
  return raw ? JSON.parse(raw) : null;
}

export async function saveProgress(entries) {
  await AsyncStorage.setItem(KEYS.PROGRESS, JSON.stringify(entries));
}

export async function getProgress() {
  const raw = await AsyncStorage.getItem(KEYS.PROGRESS);
  return raw ? JSON.parse(raw) : [];
}

export async function addProgressEntry(entry) {
  const existing = await getProgress();
  const updated = [entry, ...existing].slice(0, 90);
  await saveProgress(updated);
  return updated;
}

export async function saveWaterIntake(date, glasses) {
  const raw = await AsyncStorage.getItem(KEYS.WATER);
  const data = raw ? JSON.parse(raw) : {};
  data[date] = glasses;
  await AsyncStorage.setItem(KEYS.WATER, JSON.stringify(data));
}

export async function getWaterIntake(date) {
  const raw = await AsyncStorage.getItem(KEYS.WATER);
  const data = raw ? JSON.parse(raw) : {};
  return data[date] || 0;
}

export async function saveMeals(date, meals) {
  const raw = await AsyncStorage.getItem(KEYS.MEALS);
  const data = raw ? JSON.parse(raw) : {};
  data[date] = meals;
  await AsyncStorage.setItem(KEYS.MEALS, JSON.stringify(data));
}

export async function getMeals(date) {
  const raw = await AsyncStorage.getItem(KEYS.MEALS);
  const data = raw ? JSON.parse(raw) : {};
  return data[date] || [];
}

export async function saveGutScore(date, score) {
  const raw = await AsyncStorage.getItem(KEYS.GUT_SCORE);
  const data = raw ? JSON.parse(raw) : {};
  data[date] = score;
  await AsyncStorage.setItem(KEYS.GUT_SCORE, JSON.stringify(data));
}

export async function getGutScoreHistory() {
  const raw = await AsyncStorage.getItem(KEYS.GUT_SCORE);
  return raw ? JSON.parse(raw) : {};
}

export function todayKey() {
  return new Date().toISOString().split('T')[0];
}

export function calculateBMI(weightKg, heightCm) {
  const heightM = heightCm / 100;
  return (weightKg / (heightM * heightM)).toFixed(1);
}

export function bmiCategory(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', color: '#F4A261' };
  if (bmi < 25) return { label: 'Healthy', color: '#52B788' };
  if (bmi < 30) return { label: 'Overweight', color: '#E76F51' };
  return { label: 'Obese', color: '#E63946' };
}

export function calculateGutScore({ waterGlasses, mealsLogged, exercised, sleepHours }) {
  let score = 0;
  score += Math.min(waterGlasses * 10, 30);
  score += Math.min(mealsLogged * 15, 30);
  score += exercised ? 25 : 0;
  score += sleepHours >= 7 ? 15 : Math.floor((sleepHours / 7) * 15);
  return Math.min(score, 100);
}
