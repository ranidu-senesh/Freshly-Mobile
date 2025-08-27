import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
  Alert
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

const mockBids = [
  {
    id: 1,
    product: 'Organic Mangoes (50kg)',
    currentBid: 'Rs. 12,000',
    endTimestamp: Date.now() + 2 * 24 * 60 * 60 * 1000, // 2 days
    image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
    description: 'Fresh, juicy, and sweet mangoes from Kandy. Ideal for juice bars, hotels, and bulk buyers.',
    farmer: 'Green Valley Organic Farm',
  },
  {
    id: 2,
    product: 'Organic Tea Leaves (100kg)',
    currentBid: 'Rs. 25,000',
    endTimestamp: Date.now() + 5 * 24 * 60 * 60 * 1000, // 5 days
    image: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
    description: 'Premium Ceylon tea leaves, handpicked from Nuwara Eliya. Perfect for export or local tea shops.',
    farmer: 'Eco Harvest Farm',
  },
  {
    id: 3,
    product: 'Organic Pineapples (200kg)',
    currentBid: 'Rs. 40,000',
    endTimestamp: Date.now() + 1 * 24 * 60 * 60 * 1000, // 1 day
    image: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
    description: 'Sweet, ripe pineapples from Galle. Bulk lot for supermarkets and juice manufacturers.',
    farmer: 'Pure Nature Organics',
  },
];

// helper to format seconds into MM:SS
const formatTime = (totalSeconds: number) => {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  const pad = (n: number) => n.toString().padStart(2, '0');
  return `${pad(mins)}:${pad(secs)}`;
};

const BiddingDetailsScreen = ({ route, navigation }: any) => {
  const { biddingId } = route.params;
  const bid = mockBids.find(b => b.id === biddingId);

  const [yourBid, setYourBid] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    if (!bid) return;
    // initialize
    const tick = () => {
      const now = Date.now();
      const diff = Math.max(0, Math.floor((bid.endTimestamp - now) / 1000));
      setSecondsLeft(diff);
      if (diff === 0) clearInterval(interval);
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [bid]);

  const handlePlaceBid = () => {
    if (!yourBid) {
      Alert.alert('Please enter your bid amount.');
      return;
    }
    Alert.alert('Bid Placed', `Your bid of Rs. ${yourBid} has been submitted!`);
    setYourBid('');
  };

  if (!bid) {
    return (
      <View style={styles.centered}>
        <Text>Opportunity not found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.imageWrapper}>
        <Image source={{ uri: bid.image }} style={styles.image} />
        <View style={styles.countdownBadge}>
          <Text style={styles.countdownText}>
            {formatTime(secondsLeft)}
          </Text>
        </View>
      </View>

      <Text style={styles.product}>{bid.product}</Text>
      <Text style={styles.farmer}>Farmer: {bid.farmer}</Text>
      <Text style={styles.description}>{bid.description}</Text>
      <Text style={styles.currentBid}>Current Bid: {bid.currentBid}</Text>

      <View style={styles.inputRow}>
        <MaterialIcons name="attach-money" size={24} color="#2E7D32" />
        <TextInput
          style={styles.input}
          placeholder="Enter your bid (Rs.)"
          keyboardType="numeric"
          value={yourBid}
          onChangeText={setYourBid}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handlePlaceBid}>
        <Text style={styles.buttonText}>Submit Bid</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <MaterialIcons name="arrow-back" size={20} color="#2E7D32" />
        <Text style={styles.backText}>Back to Bulk Buying</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    padding: 20,
    alignItems: 'center',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageWrapper: {
    position: 'relative',
    marginBottom: 20,
  },
  image: {
    width: 240,
    height: 160,
    borderRadius: 12,
  },
  countdownBadge: {
    position: 'absolute',
    bottom: -12,
    right: -12,
    backgroundColor: '#2E7D32',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  countdownText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  product: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 5,
    textAlign: 'center',
  },
  farmer: {
    fontSize: 15,
    color: '#2E7D32',
    fontWeight: '600',
    marginBottom: 3,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: '#555',
    marginBottom: 10,
    textAlign: 'center',
  },
  currentBid: {
    fontSize: 16,
    color: '#2E7D32',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 20,
    width: '100%',
  },
  input: {
    flex: 1,
    height: 44,
    fontSize: 16,
    marginLeft: 5,
  },
  button: {
    backgroundColor: '#2E7D32',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  backText: {
    color: '#2E7D32',
    marginLeft: 5,
    fontSize: 15,
    fontWeight: '500',
  },
});

export default BiddingDetailsScreen;
