import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import { colors } from '../theme/colors';

const PurpleCapScreen = ({ navigation }: any) => {
  const leaderboard = [
    { rank: 1, name: 'Jasprit Bumrah', wickets: 12, matches: 5, economy: 6.2 },
    { rank: 2, name: 'Yuzvendra Chahal', wickets: 10, matches: 5, economy: 7.1 },
    { rank: 3, name: 'Arshdeep Singh', wickets: 9, matches: 5, economy: 6.8 },
    { rank: 4, name: 'Axar Patel', wickets: 8, matches: 4, economy: 6.5 },
    { rank: 5, name: 'Kuldeep Yadav', wickets: 7, matches: 5, economy: 7.3 },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.title}>🟣 Purple Cap</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.listContainer}>
          {leaderboard.map((player, index) => (
            <View key={index} style={styles.playerRow}>
              <View style={styles.rankCircle}>
                <Text style={styles.rankText}>{player.rank}</Text>
              </View>
              <View style={styles.playerInfo}>
                <Text style={styles.playerName}>{player.name}</Text>
                <Text style={styles.playerStats}>{player.matches} matches</Text>
              </View>
              <View style={styles.wicketsContainer}>
                <Text style={styles.wicketsText}>{player.wickets}W</Text>
                <Text style={styles.economyText}>{player.economy} eco</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background.primary },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: colors.border.medium },
  backButton: { fontSize: 28, color: colors.secondary.blue, marginRight: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: colors.text.primary, flex: 1 },
  listContainer: { padding: 16 },
  playerRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.background.secondary, borderRadius: 12, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: colors.border.light },
  rankCircle: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.secondary.blue, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  rankText: { fontSize: 16, fontWeight: 'bold', color: colors.text.primary },
  playerInfo: { flex: 1 },
  playerName: { fontSize: 14, fontWeight: '600', color: colors.text.primary, marginBottom: 4 },
  playerStats: { fontSize: 12, color: colors.text.secondary },
  wicketsContainer: { alignItems: 'flex-end' },
  wicketsText: { fontSize: 16, fontWeight: 'bold', color: colors.secondary.blue },
  economyText: { fontSize: 12, color: colors.text.secondary, marginTop: 4 },
});

export default PurpleCapScreen;