import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import { colors } from '../theme/colors';

const OrangeCapScreen = ({ navigation }: any) => {
  const leaderboard = [
    { rank: 1, name: 'Virat Kohli', runs: 245, matches: 5, average: 49 },
    { rank: 2, name: 'Rohit Sharma', runs: 220, matches: 5, average: 44 },
    { rank: 3, name: 'Suryakumar', runs: 185, matches: 5, average: 37 },
    { rank: 4, name: 'Hardik Pandya', runs: 165, matches: 4, average: 41.25 },
    { rank: 5, name: 'Rishabh Pant', runs: 155, matches: 5, average: 31 },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.title}>🟠 Orange Cap</Text>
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
              <View style={styles.runsContainer}>
                <Text style={styles.runsText}>{player.runs}</Text>
                <Text style={styles.averageText}>{player.average} avg</Text>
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
  backButton: { fontSize: 28, color: colors.primary.orange, marginRight: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: colors.text.primary, flex: 1 },
  listContainer: { padding: 16 },
  playerRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.background.secondary, borderRadius: 12, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: colors.border.light },
  rankCircle: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primary.orange, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  rankText: { fontSize: 16, fontWeight: 'bold', color: colors.text.primary },
  playerInfo: { flex: 1 },
  playerName: { fontSize: 14, fontWeight: '600', color: colors.text.primary, marginBottom: 4 },
  playerStats: { fontSize: 12, color: colors.text.secondary },
  runsContainer: { alignItems: 'flex-end' },
  runsText: { fontSize: 16, fontWeight: 'bold', color: colors.primary.orange },
  averageText: { fontSize: 12, color: colors.text.secondary, marginTop: 4 },
});

export default OrangeCapScreen;