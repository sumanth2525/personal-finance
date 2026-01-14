import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ReportsScreen() {
  // Dummy data
  const totalSpent = 1200;
  const totalInvestments = 4000;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Reports & Analytics</Text>
      <View style={styles.summaryCard}>
        <Text style={styles.summaryText}>Total Spent: ${totalSpent}</Text>
        <Text style={styles.summaryText}>Total Investments: ${totalInvestments}</Text>
      </View>
      <View style={styles.chartPlaceholder}>
        <Text style={{ color: '#888' }}>[Charts coming soon]</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    alignSelf: 'center',
  },
  summaryCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 18,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
  },
  summaryText: {
    fontSize: 17,
    marginBottom: 6,
  },
  chartPlaceholder: {
    backgroundColor: '#e0e0e0',
    borderRadius: 10,
    padding: 40,
    alignItems: 'center',
  },
}); 