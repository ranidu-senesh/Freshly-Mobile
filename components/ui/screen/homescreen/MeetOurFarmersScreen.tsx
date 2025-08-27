import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack'; // <-- important

type RootStackParamList = {
  GreenValley: undefined;
  EcoHarvest: undefined;
  PureNature: undefined;
  SunriseAgro: undefined;
};

type NavigationProp = StackNavigationProp<RootStackParamList>;

const farmers = [
  {
    id: 1,
    name: 'Green Valley Organic Farm',
    location: 'Kandy, Sri Lanka',
    rating: 4.8,
    image: 'https://tse2.mm.bing.net/th/id/OIP.xFSNxCWhVtEmnPvvlLQ0CQHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
    certified: true,
    products: ['Vegetables', 'Fruits', 'Herbs'],
    description: 'A family-run organic farm in the hills of Kandy, supplying fresh produce to the island.',
    screen: 'GreenValley',
  },
  {
    id: 2,
    name: 'Eco Harvest Farm',
    location: 'Nuwara Eliya, Sri Lanka',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
    certified: true,
    products: ['Tea', 'Vegetables'],
    description: 'Specializing in premium Ceylon tea and organic vegetables, grown at high altitude.',
    screen: 'EcoHarvest',
  },
  {
    id: 3,
    name: 'Pure Nature Organics',
    location: 'Galle, Sri Lanka',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
    certified: true,
    products: ['Spices', 'Coconut Products'],
    description: 'Producers of organic spices and coconut products, supporting local communities in Galle.',
    screen: 'PureNature',
  },
  {
    id: 4,
    name: 'Sunrise Agro Farm',
    location: 'Kurunegala, Sri Lanka',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
    certified: false,
    products: ['Rice', 'Pulses'],
    description: 'Known for sustainable rice and pulse cultivation using traditional methods.',
    screen: 'SunriseAgro',
  },
];

const MeetOurFarmers = () => {
  const navigation = useNavigation<NavigationProp>();

  // rest of your component code stays unchanged...



  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    for (let i = 0; i < fullStars; i++) {
      stars.push(<MaterialIcons key={`full-${i}`} name="star" size={16} color="#FFD700" />);
    }
    if (hasHalfStar) {
      stars.push(<MaterialIcons key="half" name="star-half" size={16} color="#FFD700" />);
    }
    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<MaterialIcons key={`empty-${i}`} name="star-outline" size={16} color="#FFD700" />);
    }
    return stars;
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 30 }}>
      <Text style={styles.title}>Meet Our Farmers</Text>
      <Text style={styles.subtitle}>
        Discover the passionate Sri Lankan farmers who bring you fresh, organic produce.
      </Text>

      {farmers.map(farmer => (
        <TouchableOpacity
          key={farmer.id}
          style={styles.card}
          activeOpacity={0.8}
 

        >
          <Image source={{ uri: farmer.image }} style={styles.image} />
          <View style={styles.info}>
            <View style={styles.headerRow}>
              <Text style={styles.name}>{farmer.name}</Text>
              {farmer.certified && (
                <MaterialIcons name="verified" size={18} color="#2E7D32" style={{ marginLeft: 5 }} />
              )}
            </View>
            <Text style={styles.location}>{farmer.location}</Text>
            <View style={styles.ratingRow}>
              {renderStars(farmer.rating)}
              <Text style={styles.ratingText}>{farmer.rating.toFixed(1)}</Text>
            </View>
            <Text style={styles.products}>Products: {farmer.products.join(', ')}</Text>
            <Text style={styles.description} numberOfLines={3} ellipsizeMode="tail">
              {farmer.description}
            </Text>
          </View>
        </TouchableOpacity>
      ))}

      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <MaterialIcons name="arrow-back" size={20} color="#2E7D32" />
        <Text style={styles.backText}>Back to Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    padding: 15,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 6,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#555',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 18,
    flexDirection: 'row',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    overflow: 'hidden',
  },
  image: {
    width: 110,
    height: 110,
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
  },
  info: {
    flex: 1,
    padding: 14,
    justifyContent: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flexShrink: 1,
  },
  location: {
    fontSize: 13,
    color: '#666',
    marginBottom: 6,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  ratingText: {
    fontSize: 13,
    color: '#666',
    marginLeft: 6,
  },
  products: {
    fontSize: 13,
    color: '#2E7D32',
    marginBottom: 6,
  },
  description: {
    fontSize: 13,
    color: '#555',
    fontStyle: 'italic',
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    alignSelf: 'flex-start',
  },
  backText: {
    color: '#2E7D32',
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default MeetOurFarmers;
