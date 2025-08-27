import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';

export default function PureNatureScreen() {
  const farm = {
    id: 3,
    name: 'Pure Nature Organics',
    location: 'Galle, Sri Lanka',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
    certified: true,
    products: ['Spices', 'Coconut Products'],
    description: 'Producers of organic spices and coconut products, supporting local communities in Galle.',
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
