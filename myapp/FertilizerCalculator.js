import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const FertilizerCalculator = () => {
  const [treeCount, setTreeCount] = useState(1);

  const increment = () => setTreeCount(treeCount + 1);
  const decrement = () => {
    if (treeCount > 1) setTreeCount(treeCount - 1);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Fertilizer Calculator</Text>
      
      {/* Tree Count Section */}
      <View style={styles.treeCounterContainer}>
        <TouchableOpacity onPress={decrement} style={styles.counterButton}>
          <Text style={styles.counterButtonText}>-</Text>
        </TouchableOpacity>
        <Text style={styles.treeCount}>{treeCount}</Text>
        <TouchableOpacity onPress={increment} style={styles.counterButton}>
          <Text style={styles.counterButtonText}>+</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.treeLabel}>Trees</Text>
      
      {/* Calculate Button */}
      <TouchableOpacity style={styles.calculateButton}>
        <Text style={styles.calculateButtonText}>Calculate</Text>
      </TouchableOpacity>
      
      {/* Fertilizer Options */}
      <Text style={styles.fertilizerTitle}>Choose your preferred fertilizer combination (recommended amount for one year):</Text>

      <View style={styles.optionCard}>
        <Text style={styles.optionTitle}>MOP/TSP/Urea</Text>
        <Text style={styles.optionText}>MOP: 500 g</Text>
        <Text style={styles.optionText}>TSP: 217 g</Text>
        <Text style={styles.optionText}>Urea: 435 g</Text>
        <TouchableOpacity style={styles.productButton}>
          <Text style={styles.productButtonText}>Find Products</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.optionCard}>
        <Text style={styles.optionTitle}>DAP/MOP/Urea</Text>
        <Text style={styles.optionText}>DAP: 217 g</Text>
        <Text style={styles.optionText}>MOP: 500 g</Text>
        <Text style={styles.optionText}>Urea: 350 g</Text>
        <TouchableOpacity style={styles.productButton}>
          <Text style={styles.productButtonText}>Find Products</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  treeCounterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  counterButton: {
    backgroundColor: '#e0e0e0',
    padding: 10,
    borderRadius: 5,
    marginHorizontal: 20,
  },
  counterButtonText: {
    fontSize: 20,
  },
  treeCount: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  treeLabel: {
    textAlign: 'center',
    fontSize: 16,
    marginBottom: 20,
  },
  calculateButton: {
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 20,
  },
  calculateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  fertilizerTitle: {
    fontSize: 16,
    marginBottom: 10,
  },
  optionCard: {
    backgroundColor: '#f9f9f9',
    padding: 16,
    borderRadius: 10,
    marginBottom: 20,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  optionText: {
    fontSize: 14,
    marginBottom: 5,
  },
  productButton: {
    backgroundColor: '#007BFF',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 10,
  },
  productButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default FertilizerCalculator;