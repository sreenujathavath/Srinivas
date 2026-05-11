import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TextInput,
  Pressable, Alert, KeyboardAvoidingView, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SHADOWS } from '../theme/colors';
import { saveProfile, getProfile, calculateBMI, bmiCategory } from '../utils/storage';

const GOALS = [
  { id: 'gut_repair', label: 'Gut Repair & Heal', icon: '🌿' },
  { id: 'weight_loss', label: 'Lose Weight', icon: '⚖️' },
  { id: 'muscle_gain', label: 'Build Muscle', icon: '💪' },
  { id: 'anti_inflam', label: 'Reduce Inflammation', icon: '🧬' },
  { id: 'longevity', label: 'Longevity & Energy', icon: '⚡' },
];

const ACTIVITY_LEVELS = [
  { id: 'sedentary', label: 'Sedentary', desc: 'Little to no exercise', icon: '🪑' },
  { id: 'light', label: 'Light', desc: '1–3 days/week', icon: '🚶' },
  { id: 'moderate', label: 'Moderate', desc: '3–5 days/week', icon: '🚴' },
  { id: 'active', label: 'Active', desc: '6–7 days/week', icon: '🏋️' },
];

const DIET_TYPES = [
  { id: 'omnivore', label: 'Omnivore', icon: '🍖' },
  { id: 'flexitarian', label: 'Flexitarian', icon: '🥗' },
  { id: 'vegetarian', label: 'Vegetarian', icon: '🥦' },
  { id: 'vegan', label: 'Vegan', icon: '🌱' },
  { id: 'keto', label: 'Keto', icon: '🥑' },
  { id: 'paleo', label: 'Paleo', icon: '🥩' },
];

export default function ProfileScreen() {
  const [form, setForm] = useState({
    name: '', age: '', weightKg: '', heightCm: '', gender: 'prefer_not',
    goal: '', activityLevel: '', dietType: '', sleepHours: '7',
  });
  const [saved, setSaved] = useState(false);
  const [existing, setExisting] = useState(false);

  useEffect(() => {
    getProfile().then(p => {
      if (p) {
        setForm({ ...form, ...p, weightKg: String(p.weightKg), heightCm: String(p.heightCm), age: String(p.age), sleepHours: String(p.sleepHours || 7) });
        setExisting(true);
      }
    });
  }, []);

  const bmi = form.weightKg && form.heightCm
    ? calculateBMI(parseFloat(form.weightKg), parseFloat(form.heightCm))
    : null;
  const bmiInfo = bmi ? bmiCategory(parseFloat(bmi)) : null;

  const handleSave = async () => {
    if (!form.name.trim()) { Alert.alert('Name required', 'Please enter your name.'); return; }
    if (!form.weightKg || !form.heightCm) { Alert.alert('Missing info', 'Please enter weight and height.'); return; }
    const profile = {
      ...form,
      weightKg: parseFloat(form.weightKg),
      heightCm: parseFloat(form.heightCm),
      age: parseInt(form.age) || 0,
      sleepHours: parseFloat(form.sleepHours) || 7,
      updatedAt: new Date().toISOString(),
    };
    await saveProfile(profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={['#1B4332', '#2D6A4F']} style={styles.header}>
          <Text style={styles.headerTitle}>Your Health Profile</Text>
          <Text style={styles.headerSub}>Personalise your gut health journey</Text>
          {bmi && (
            <View style={[styles.bmiDisplay, { borderColor: bmiInfo.color + '66' }]}>
              <Text style={styles.bmiLabel}>Your BMI</Text>
              <Text style={[styles.bmiValue, { color: bmiInfo.color }]}>{bmi}</Text>
              <View style={[styles.bmiPill, { backgroundColor: bmiInfo.color + '22' }]}>
                <Text style={[styles.bmiCategory, { color: bmiInfo.color }]}>{bmiInfo.label}</Text>
              </View>
            </View>
          )}
        </LinearGradient>

        <View style={styles.form}>
          {/* Personal Info */}
          <SectionCard title="Personal Information" icon="👤">
            <Field
              label="Full Name"
              value={form.name}
              onChange={v => setForm(f => ({ ...f, name: v }))}
              placeholder="Your name"
            />
            <Field
              label="Age"
              value={form.age}
              onChange={v => setForm(f => ({ ...f, age: v }))}
              placeholder="Years"
              keyboardType="numeric"
            />
            <View style={styles.genderRow}>
              <Text style={styles.fieldLabel}>Gender</Text>
              <View style={styles.genderOptions}>
                {[['male', '♂ Male'], ['female', '♀ Female'], ['prefer_not', 'Prefer not to say']].map(([val, label]) => (
                  <Pressable
                    key={val}
                    onPress={() => setForm(f => ({ ...f, gender: val }))}
                    style={[styles.genderOption, form.gender === val && styles.genderSelected]}
                  >
                    <Text style={[styles.genderText, form.gender === val && styles.genderTextSelected]}>{label}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </SectionCard>

          {/* Body Measurements */}
          <SectionCard title="Body Measurements" icon="📏">
            <View style={styles.twoCol}>
              <View style={{ flex: 1 }}>
                <Field
                  label="Weight (kg)"
                  value={form.weightKg}
                  onChange={v => setForm(f => ({ ...f, weightKg: v }))}
                  placeholder="e.g. 72"
                  keyboardType="numeric"
                />
              </View>
              <View style={{ flex: 1 }}>
                <Field
                  label="Height (cm)"
                  value={form.heightCm}
                  onChange={v => setForm(f => ({ ...f, heightCm: v }))}
                  placeholder="e.g. 170"
                  keyboardType="numeric"
                />
              </View>
            </View>
            <Field
              label="Average Sleep (hours/night)"
              value={form.sleepHours}
              onChange={v => setForm(f => ({ ...f, sleepHours: v }))}
              placeholder="e.g. 7.5"
              keyboardType="numeric"
            />
          </SectionCard>

          {/* Health Goal */}
          <SectionCard title="Primary Health Goal" icon="🎯">
            <View style={styles.optionsGrid}>
              {GOALS.map(g => (
                <Pressable
                  key={g.id}
                  onPress={() => setForm(f => ({ ...f, goal: g.id }))}
                  style={[styles.optionCard, form.goal === g.id && styles.optionSelected]}
                >
                  <Text style={styles.optionIcon}>{g.icon}</Text>
                  <Text style={[styles.optionLabel, form.goal === g.id && styles.optionLabelSelected]}>{g.label}</Text>
                </Pressable>
              ))}
            </View>
          </SectionCard>

          {/* Activity Level */}
          <SectionCard title="Activity Level" icon="⚡">
            {ACTIVITY_LEVELS.map(a => (
              <Pressable
                key={a.id}
                onPress={() => setForm(f => ({ ...f, activityLevel: a.id }))}
                style={[styles.activityRow, form.activityLevel === a.id && styles.activitySelected]}
              >
                <Text style={styles.activityIcon}>{a.icon}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.activityLabel, form.activityLevel === a.id && { color: COLORS.primary }]}>{a.label}</Text>
                  <Text style={styles.activityDesc}>{a.desc}</Text>
                </View>
                {form.activityLevel === a.id && <Text style={styles.checkmark}>✓</Text>}
              </Pressable>
            ))}
          </SectionCard>

          {/* Diet Type */}
          <SectionCard title="Diet Type" icon="🥗">
            <View style={styles.optionsGrid}>
              {DIET_TYPES.map(d => (
                <Pressable
                  key={d.id}
                  onPress={() => setForm(f => ({ ...f, dietType: d.id }))}
                  style={[styles.optionCard, form.dietType === d.id && styles.optionSelected]}
                >
                  <Text style={styles.optionIcon}>{d.icon}</Text>
                  <Text style={[styles.optionLabel, form.dietType === d.id && styles.optionLabelSelected]}>{d.label}</Text>
                </Pressable>
              ))}
            </View>
          </SectionCard>

          {/* Save Button */}
          <Pressable onPress={handleSave} style={({ pressed }) => [styles.saveBtn, pressed && { opacity: 0.88 }]}>
            <LinearGradient colors={saved ? ['#52B788', '#2D6A4F'] : ['#2D6A4F', '#1B4332']} style={styles.saveBtnGradient}>
              <Text style={styles.saveBtnText}>{saved ? '✓ Profile Saved!' : existing ? 'Update Profile' : 'Save Profile'}</Text>
            </LinearGradient>
          </Pressable>

          <View style={styles.bottomPad} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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

function Field({ label, value, onChange, placeholder, keyboardType }) {
  return (
    <View style={styles.fieldWrapper}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textLight}
        keyboardType={keyboardType || 'default'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    paddingTop: 56,
    paddingBottom: 24,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: { fontSize: 24, fontWeight: '800', color: '#fff', marginBottom: 4 },
  headerSub: { fontSize: 14, color: 'rgba(255,255,255,0.7)' },
  bmiDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 14,
    borderWidth: 1,
    marginTop: 14,
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 12,
  },
  bmiLabel: { fontSize: 12, color: 'rgba(255,255,255,0.7)', fontWeight: '500' },
  bmiValue: { fontSize: 24, fontWeight: '800' },
  bmiPill: { borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4 },
  bmiCategory: { fontSize: 13, fontWeight: '700' },
  form: { padding: 16, gap: 14 },
  card: { backgroundColor: COLORS.surface, borderRadius: 18, ...SHADOWS.small, overflow: 'hidden' },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 14, borderBottomWidth: 1, borderBottomColor: COLORS.borderLight, backgroundColor: COLORS.surfaceAlt },
  cardIcon: { fontSize: 18 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary },
  cardBody: { padding: 14, gap: 10 },
  fieldWrapper: { gap: 4 },
  fieldLabel: { fontSize: 12, fontWeight: '600', color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: 0.4 },
  input: { backgroundColor: COLORS.background, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, color: COLORS.textPrimary, borderWidth: 1, borderColor: COLORS.border },
  twoCol: { flexDirection: 'row', gap: 10 },
  genderRow: { gap: 6 },
  genderOptions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  genderOption: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: COLORS.background, borderWidth: 1, borderColor: COLORS.border },
  genderSelected: { backgroundColor: COLORS.primary + '18', borderColor: COLORS.primary },
  genderText: { fontSize: 13, color: COLORS.textSecondary, fontWeight: '500' },
  genderTextSelected: { color: COLORS.primary, fontWeight: '700' },
  optionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  optionCard: { alignItems: 'center', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 14, backgroundColor: COLORS.background, borderWidth: 1.5, borderColor: COLORS.border, minWidth: 80 },
  optionSelected: { backgroundColor: COLORS.primary + '15', borderColor: COLORS.primary },
  optionIcon: { fontSize: 20, marginBottom: 4 },
  optionLabel: { fontSize: 11, color: COLORS.textSecondary, fontWeight: '500', textAlign: 'center' },
  optionLabelSelected: { color: COLORS.primary, fontWeight: '700' },
  activityRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 12, borderWidth: 1.5, borderColor: COLORS.border },
  activitySelected: { borderColor: COLORS.primary, backgroundColor: COLORS.primary + '10' },
  activityIcon: { fontSize: 22, width: 32, textAlign: 'center' },
  activityLabel: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  activityDesc: { fontSize: 11, color: COLORS.textMuted, marginTop: 1 },
  checkmark: { fontSize: 16, color: COLORS.primary, fontWeight: '700' },
  saveBtn: { borderRadius: 16, overflow: 'hidden', marginTop: 6 },
  saveBtnGradient: { paddingVertical: 16, alignItems: 'center' },
  saveBtnText: { fontSize: 16, fontWeight: '800', color: '#fff', letterSpacing: 0.5 },
  bottomPad: { height: 32 },
});
