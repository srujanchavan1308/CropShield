import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const PestsDiseasesScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Diseases By Stage</Text>
      <Text style={styles.subtitle}>All pests and diseases that might appear in your crop at different stages.</Text>

      {/* Seedling Stage */}
      <View style={styles.stageContainer}>
        <Text style={styles.stageTitle}>Seedling Stage</Text>
        <View style={styles.cardContainer}>
          <DiseaseCard title="Yellow and Black Sigatoka" type="Fungus" />
          <DiseaseCard title="Aphids" type="Insect" />
          <DiseaseCard title="Root Borer" type="Insect" />
          <DiseaseCard title="Banana Lace Wing Bug" type="Insect" />
        </View>
      </View>

      {/* Vegetative Stage */}
      <View style={styles.stageContainer}>
        <Text style={styles.stageTitle}>Vegetative Stage</Text>
        <View style={styles.cardContainer}>
          <DiseaseCard title="Yellow and Black Sigatoka" type="Fungus" />
          <DiseaseCard title="Panama Disease" type="Fungus" />
          <DiseaseCard title="Sooty Mold" type="Fungus" />
          <DiseaseCard title="Bacterial Soft Rot of Banana" type="Bacteria" />
        </View>
      </View>

      {/* Flowering Stage */}
      <View style={styles.stageContainer}>
        <Text style={styles.stageTitle}>Flowering Stage</Text>
        <View style={styles.cardContainer}>
          <DiseaseCard title="Yellow and Black Sigatoka" type="Fungus" />
          <DiseaseCard title="Panama Disease" type="Fungus" />
          <DiseaseCard title="Sooty Mold" type="Fungus" />
          <DiseaseCard title="Bacterial Soft Rot of Banana" type="Bacteria" />
        </View>
      </View>

      {/* Additional stages like Fruiting and Harvesting can be added similarly */}
    </ScrollView>
  );
};

const DiseaseCard = ({ title, type }) => (
  <View style={styles.card}>
    <Text style={styles.cardTitle}>{title}</Text>
    <Text style={styles.cardType}>{type}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    marginBottom: 16,
    textAlign: 'center',
  },
  stageContainer: {
    marginBottom: 20,
  },
  stageTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007BFF',
    marginBottom: 8,
  },
  cardContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    width: '48%',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  cardType: {
    fontSize: 14,
    color: 'gray',
  },
});

export default PestsDiseasesScreen;