import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';

const investments = [
  { id: '1', name: 'Stocks', invested: 2000, target: 5000, type: 'Equity' },
  { id: '2', name: 'Mutual Fund', invested: 1500, target: 3000, type: 'Debt' },
  { id: '3', name: 'Crypto', invested: 500, target: 2000, type: 'Crypto' },
];

const InvestmentCard = ({ item }) => (
  <View style={styles.card}>
    <Text style={styles.title}>{item.name}</Text>
    <Text>Invested: ${item.invested}</Text>
    <Text>Target: ${item.target}</Text>
    <Text>Type: {item.type}</Text>
  </View>
);

export default function InvestmentsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Investments</Text>
      <FlatList
        data={investments}
        keyExtractor={item => item.id}
        renderItem={InvestmentCard}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
      <TouchableOpacity style={styles.addButton}>
        <Text style={styles.addButtonText}>+ Add Investment</Text>
      </TouchableOpacity>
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
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 18,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  addButton: {
    backgroundColor: '#1976d2',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
}); 