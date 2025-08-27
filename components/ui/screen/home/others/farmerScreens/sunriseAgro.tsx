import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import React from 'react';


export default function SunriseAgroScreen() {
  const farm = {
    id: 4,
    name: 'Sunrise Agro Farm',
    location: 'Kurunegala, Sri Lanka',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
    certified: false,
    products: ['Rice', 'Pulses'],
    description: 'Known for sustainable rice and pulse cultivation using traditional methods.',
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: farm.image }} style={styles.image} />

      <Text style={styles.name}>{farm.name}</Text>

      <Text style={styles.location}>{farm.location}</Text>

      <Text style={styles.rating}>Rating: {farm.rating} ⭐</Text>

      <Text style={farm.certified ? styles.certified : styles.notCertified}>
        {farm.certified ? '✅ Certified Organic' : '❌ Not Certified'}
      </Text>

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
    backgroundColor: '#f9fbe7',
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
  notCertified: {
    marginTop: 6,
    fontSize: 14,
    color: '#d32f2f',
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
