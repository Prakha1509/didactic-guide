import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import { colors } from '../theme/colors';

const HomeScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.appName}>🏏 Gully Test</Text>
          <Text style={styles.tagline}>Premium Cricket Scoring</Text>
        </View>

        <View style={styles.actionsContainer}>
          <TouchableOpacity style={[styles.actionButton, styles.primaryButton]}>
            <Text style={styles.buttonIcon}>➕</Text>
            <Text style={styles.buttonText}>Start New Match</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.actionButton, styles.secondaryButton]}>
            <Text style={styles.buttonIcon}>🔴</Text>
            <Text style={styles.buttonText}>Live Match</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.actionButton, styles.tertiaryButton]}>
            <Text style={styles.buttonIcon}>📊</Text>
            <Text style={styles.buttonText}>Previous Matches</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.leaderboardSection}>
          <Text style={styles.sectionTitle}>Leaderboards</Text>

          <TouchableOpacity style={styles.leaderboardCard}>
            <View style={styles.leaderboardBadge}>
              <Text style={styles.badgeText}>🟠</Text>
            </View>
            <View style={styles.leaderboardInfo}>
              <Text style={styles.leaderboardTitle}>Orange Cap</Text>
              <Text style={styles.leaderboardSubtitle}>Highest Run Scorers</Text>
            </View>
            <Text style={styles.arrowIcon}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.leaderboardCard}>
            <View style={styles.leaderboardBadge}>
              <Text style={styles.badgeText}>🟣</Text>
            </View>
            <View style={styles.leaderboardInfo}>
              <Text style={styles.leaderboardTitle}>Purple Cap</Text>
              <Text style={styles.leaderboardSubtitle}>Highest Wicket Takers</Text>
            </View>
            <Text style={styles.arrowIcon}>›</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background.primary },
  header: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 30 },
  appName: { fontSize: 32, fontWeight: 'bold', color: colors.text.primary, marginBottom: 5 },
  tagline: { fontSize: 14, color: colors.text.secondary },
  actionsContainer: { paddingHorizontal: 20, marginBottom: 30, gap: 12 },
  actionButton: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, paddingHorizontal: 20, borderRadius: 12, gap: 12 },
  primaryButton: { backgroundColor: colors.primary.orange },
  secondaryButton: { backgroundColor: colors.secondary.blue },
  tertiaryButton: { backgroundColor: colors.background.secondary, borderWidth: 1, borderColor: colors.border.medium },
  buttonIcon: { fontSize: 20 },
  buttonText: { fontSize: 16, fontWeight: '600', color: colors.text.primary, flex: 1 },
  leaderboardSection: { paddingHorizontal: 20, marginBottom: 30 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: colors.text.primary, marginBottom: 12 },
  leaderboardCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.background.secondary, borderRadius: 12, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: colors.border.light },
  leaderboardBadge: { width: 50, height: 50, borderRadius: 25, backgroundColor: colors.background.tertiary, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  badgeText: { fontSize: 24 },
  leaderboardInfo: { flex: 1 },
  leaderboardTitle: { fontSize: 16, fontWeight: '600', color: colors.text.primary, marginBottom: 4 },
  leaderboardSubtitle: { fontSize: 12, color: colors.text.secondary },
  arrowIcon: { fontSize: 24, color: colors.text.secondary },
});

export default HomeScreen;