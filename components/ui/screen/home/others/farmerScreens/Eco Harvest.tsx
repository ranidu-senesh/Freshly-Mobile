import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import React from 'react';

export default function EcoHarvestScreen() {
  const farm = {
    id: 2,
    name: 'Eco Harvest Farm',
    location: 'Nuwara Eliya, Sri Lanka',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
    certified: true,
    products: ['Tea', 'Vegetables'],
    description: 'Specializing in premium Ceylon tea and organic vegetables, grown at high altitude.',
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: farm.image }} style={styles.image} />

      <Text style={styles.name}>{farm.name}</Text>

      <Text style={styles.location}>{farm.location}</Text>

      <Text style={styles.rating}>Rating: {farm.rating} ⭐</Text>

      {farm.certified && <Text style={styles.certified}>✅ Certified Organic</Text>}

      <Text style={styles.sectionTitle}>Products</Text>
      <Text style={styles.products}>{farm.products.join(', ')}</Text>

      <Text style={styles.sectionTitle}>About</Text>
      <Text style={styles.description}>{farm.description}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#f0fff4',
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 20,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2e7d32',
    textAlign: 'center',
  },
  location: {
    fontSize: 16,
    color: '#555',
    marginTop: 4,
    textAlign: 'center',
  },
  rating: {
    fontSize: 16,
    marginTop: 4,
    color: '#ff9800',
    textAlign: 'center',
  },
  certified: {
    marginTop: 6,
    fontSize: 14,
    color: '#4caf50',
    fontWeight: '600',
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 20,
    color: '#388e3c',
    alignSelf: 'flex-start',
  },
  products: {
    fontSize: 16,
    color: '#333',
    marginTop: 6,
    alignSelf: 'flex-start',
  },
  description: {
    fontSize: 16,
    color: '#444',
    marginTop: 10,
    lineHeight: 22,
    alignSelf: 'flex-start',
  },
});
